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
        var sphere = v.GetBoundingSphere(function () { return true; });
        var c = sphere.center;
        v.SetCamera(new OV.Camera(
          new OV.Coord3D(c.x, c.y, c.z + sphere.radius * 3),  // camera position
          new OV.Coord3D(c.x, c.y, c.z),                      // look at center
          new OV.Coord3D(0, 1, 0),                            // which way is up
          45
        ));
        v.FitSphereToWindow(sphere, false);
        var home = viewer.GetViewer().GetCamera().Clone();
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn step-viewer-reset';
        button.textContent = 'Reset view';
        button.onclick = function () { viewer.GetViewer().SetCamera(home.Clone()); };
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
