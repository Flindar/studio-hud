# studio-hud

An HTML page that looks like a 3D editor around your render: object list, materials, key frames, console and three small views. 1080 x 1440, made for vertical video.

![The panel](example.jpg)

## Try it

Open `index.html#play` in Chrome. To use your own render:

1. put the frames into `frames/` as `0000.jpg`, `0001.jpg` and so on, 806 x 956
2. edit `scene.js`: names, captions, object list, key frames, console lines
3. edit `stats.js`: put the real numbers of your scene there

`window.render(t)` draws any moment, so the page can be captured frame by frame with html-to-mp4.

Please keep the numbers real. People who work in 3D notice invented ones. The panel is an original design and not a Blender window.

## The set

Start here: [character-starter](https://github.com/Flindar/character-starter), a simple viking and a plague doctor, one command to a finished video

1. [blender-shapes](https://github.com/Flindar/blender-shapes): build a detailed object from Python
2. [blender-hand](https://github.com/Flindar/blender-hand): a realistic hand that holds something
3. [impact-fx](https://github.com/Flindar/impact-fx): ice, shockwave, sparks and lightning
4. [mouse-orbit](https://github.com/Flindar/mouse-orbit): turn any model like a person with a mouse
5. [parallel-render](https://github.com/Flindar/parallel-render): render with several Blender processes, stop and resume
6. [studio-hud](https://github.com/Flindar/studio-hud): put it inside a 3D editor panel
7. [hit-sounds](https://github.com/Flindar/hit-sounds): make the sound
8. [html-to-mp4](https://github.com/Flindar/html-to-mp4): turn the page into a video

This is a cleaned up, simplified version of the code behind the character videos on [@8Flindar8](https://x.com/8Flindar8). It was written with Claude. The full characters from the videos are not included.

MIT license.
