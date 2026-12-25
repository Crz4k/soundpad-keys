const net = require('net');
const WebSocket = require('ws');
const arg = name => process.argv[process.argv.indexOf(name) + 1];
const PIPE = process.env.SOUNDPAD_PIPE || '\\\\.\\pipe\\sp_remote_control';

// Sends one command to Soundpad and resolves with its reply.
function soundpad(command) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let idle;
    const sock = net.connect(PIPE, () => sock.write(command));
    const limit = setTimeout(() => done(new Error('no reply')), 3000);
    function done(err) {
      clearTimeout(limit); clearTimeout(idle); sock.destroy();
      err ? reject(err) : resolve(Buffer.concat(chunks).toString('utf8').replace(/\0/g, ''));
    }
    // replies have no end marker, so wait until the data stops
    sock.on('data', d => { chunks.push(d); clearTimeout(idle); idle = setTimeout(done, 150); });
    sock.on('error', done);
  });
}

const settings = {};
const ws = new WebSocket('ws://127.0.0.1:' + arg('-port'));
const send = message => ws.send(JSON.stringify(message));
ws.on('open', () => send({ event: arg('-registerEvent'), uuid: arg('-pluginUUID') }));
ws.on('close', () => process.exit(0));

async function sendList(context, action) {
  let sounds = [], error = '';
  try {
    const xml = await soundpad('GetSoundlist()');
    sounds = (xml.match(/<Sound\b[^>]*>/g) || []).map(tag => {
      const get = name => (tag.match(new RegExp('\\s' + name + '="([^"]*)"')) || [])[1];
      return { index: Number(get('index')), title: get('title') || 'Sound ' + get('index') };
    });
    if (!sounds.length) error = 'No sounds found in Soundpad.';
  } catch (e) { error = 'Cannot reach Soundpad. Is it running?'; }
  send({ event: 'sendToPropertyInspector', context, action, payload: { sounds, error } });
}

ws.on('message', async data => {
  const { event, action, context, payload = {} } = JSON.parse(data);
  if (payload.settings) settings[context] = payload.settings;
  if (event === 'sendToPlugin' && payload.list) return sendList(context, action);
  if (event !== 'keyDown') return;
  const stop = action.endsWith('.stop');
  const index = Number((settings[context] || {}).index);
  if (!stop && !index) return send({ event: 'showAlert', context });
  try {
    const reply = await soundpad(stop ? 'DoStopSound()' : 'DoPlaySound(' + index + ')');
    if (!reply.startsWith('R-200')) send({ event: 'showAlert', context });
  } catch (e) { send({ event: 'showAlert', context }); }
});
