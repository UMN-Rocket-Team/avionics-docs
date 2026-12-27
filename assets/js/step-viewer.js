document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.step-viewer').forEach(function (box) {
    var status = box.querySelector('.step-viewer-status');
    if (typeof OV === 'undefined') {
      status.textContent = 'The 3D viewer library did not load.';
      return;
    }
    var viewer = new OV.EmbeddedViewer(box, {
      backgroundColor: new OV.RGBAColor(245, 246, 250, 255),
      defaultColor: new OV.RGBColor(160, 170, 185),
      edgeSettings: new OV.EdgeSettings(!/\.(glb|gltf|obj)$/i.test(box.dataset.model), new OV.RGBColor(40, 40, 40), 1),
      onModelLoaded: function () {
        status.remove();
        var v = viewer.GetViewer();
        var bounds = v.GetBoundingBox(function () { return true; });
        var lo = bounds.min, hi = bounds.max;
        var x = (lo.x + hi.x) / 2, y = (lo.y + hi.y) / 2, z = (lo.z + hi.z) / 2;

        function fit() {
          var aspect = box.clientWidth / box.clientHeight;
          var t = Math.tan(Math.PI / 8); // half of the 45° view angle
          var distance = 1.1 * Math.max(      // 1.1 leaves a small margin
            (hi.y - lo.y) / 2 / t,
            (hi.x - lo.x) / 2 / (t * aspect)
          ) + (hi.z - lo.z) / 2;
          v.SetCamera(new OV.Camera(
            new OV.Coord3D(x, y, z + distance),
            new OV.Coord3D(x, y, z),
            new OV.Coord3D(0, 1, 0),
            45
          ));
        }
        fit();

        var lastWidth = box.clientWidth;
        window.addEventListener('resize', function () {
          if (box.clientWidth !== lastWidth) {
            lastWidth = box.clientWidth;
            fit();
          }
        });
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn step-viewer-reset';
        button.textContent = 'Reset view';
        button.onclick = fit;
        box.appendChild(button);
      },
      onModelLoadFailed: function () {
        status.textContent = 'Could not load this model. Check the file path.';
      }
    });
    var base = new URL(box.dataset.model, location.href);
    var extras = (box.dataset.extra || '').split(',')
      .map(function (name) { return name.trim(); })
      .filter(Boolean)
      .map(function (name) { return new URL(name, base).href; });
    viewer.LoadModelFromUrlList([box.dataset.model].concat(extras));
  });
});
