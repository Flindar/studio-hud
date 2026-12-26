// Everything the panel shows. Put your own frames into frames/ as 0000.jpg, 0001.jpg ... and edit this file.
window.SCENE = {
  name: 'Lantern', app: 'My Studio', label: 'Python + Blender', handle: '@yourname', duration: 110 / 30, fps: 30, ext: '.jpg',
  agent: 'console', codeFile: 'example.py',
  // one entry per action: at = second in the video, from = first frame, count = number of frames, tracks = key frames on the motion sheet
  clips: [{ name: 'Turn', dir: 'frames', at: 0, from: 0, count: 110, tracks: [{ name: 'Cam', keys: [3, 24, 28, 46, 49, 55, 59, 82, 86, 108] }] }],
  camera: [[0, 1, 50, 50]],                         // [second, zoom, x %, y %]
  captions: [[0, ''], [0.6, 'built from code'], [3.2, '']],
  tree: [[0, 'col', 'Scene Collection'], [1, 'cam', 'Cam'], [1, 'group', 'Lantern'], [2, 'mesh', 'Base'], [2, 'mesh', 'Foot'], [2, 'mesh', 'Bar'], [2, 'mesh', 'Roof'], [2, 'mesh', 'Candle'], [2, 'mesh', 'Moss'], [2, 'light', 'FlameLight']],
  materialOrder: [['brass', 'Roof', 0], ['iron', 'Bar', 0.8], ['stone', 'Base', 1.6], ['wood', 'Candle', 2.3], ['moss', 'Moss', 3]],
  refs: [{ name: 'motion', dir: 'frames' }, { name: 'side', src: 'frames/0030.jpg' }, { name: 'back', src: 'frames/0055.jpg' }],
  code: [[0, "lathe('Roof', 'brass', None, profile)"], [0.8, "tube('Bar', 'iron', None, points, radii)"], [1.6, "lathe('Base', 'stone', None, profile)"], [2.3, "moss = Bag()  # 260 tufts, one mesh"]]
};