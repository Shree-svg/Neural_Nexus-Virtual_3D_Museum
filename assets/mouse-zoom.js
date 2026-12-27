AFRAME.registerComponent('mouse-zoom', {
  init: function () {
    const cam = this.el.getObject3D('camera');

    window.addEventListener('wheel', (e) => {
      if (!cam) return;

      cam.fov += e.deltaY * 0.03;

      // limit zoom range (important)
      cam.fov = Math.max(25, Math.min(90, cam.fov));

      cam.updateProjectionMatrix();
    });
  }
});
