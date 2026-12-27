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
      edgeSettings: new OV.EdgeSettings(!/\.(glb|gltf)$/i.test(box.dataset.model), new OV.RGBColor(40, 40, 40), 1),
      onModelLoaded: function () { status.remove(); },
      onModelLoadFailed: function () {
        status.textContent = 'Could not load this model. Check the file path.';
      }
    });
    viewer.LoadModelFromUrlList([box.dataset.model]);
  });
});
