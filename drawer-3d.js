import * as THREE from './vendor/three.module.js';
const canvas=document.querySelector('#drawer-canvas'),slot=canvas?.parentElement;
if(canvas){
 try{
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.set(3.9,3.1,6.2);camera.lookAt(0,0,0);
  scene.add(new THREE.HemisphereLight(0xffedc5,0x243b31,2.4));const light=new THREE.DirectionalLight(0xffdb9a,3.2);light.position.set(-3,6,5);scene.add(light);
  const model=new THREE.Group(),tray=new THREE.Group();scene.add(model);model.add(tray);
  const wood=new THREE.MeshStandardMaterial({color:0x9a7046,roughness:.82}),edge=new THREE.MeshStandardMaterial({color:0x4b372a,roughness:.9}),brass=new THREE.MeshStandardMaterial({color:0xcfa45f,metalness:.65,roughness:.35}),paper=new THREE.MeshStandardMaterial({color:0xf6eedb,roughness:.95});
  function box(w,h,d,x,y,z,mat,parent=model){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh;}
  box(2.4,.15,1.8,0,-.8,0,edge);box(.15,1.8,1.8,-1.2,0,0,wood);box(.15,1.8,1.8,1.2,0,0,wood);box(2.4,.15,1.8,0,.9,0,wood);box(2.4,1.8,.12,0,0,-.9,edge);
  box(2.1,.12,1.7,0,-.65,0,wood,tray);box(2.2,.9,.13,0,-.2,.91,wood,tray);box(.1,.8,1.7,-1.02,-.25,0,wood,tray);box(.1,.8,1.7,1.02,-.25,0,wood,tray);
  for(let i=0;i<8;i++){const card=box(1.78,.78,.035,0,-.10,-.58+i*.17,paper,tray);card.rotation.x=-.11;box(.38,.09,.04,-.5+(i%3)*.45,.32,-.58+i*.17,paper,tray);}
  box(.88,.28,.05,0,-.12,1.01,brass,tray);box(.70,.17,.055,0,-.12,1.045,edge,tray);box(.47,.055,.12,0,-.12,1.105,brass,tray);
  let state={progress:.35,moving:false};
  function render(){const r=slot.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();tray.position.z=.2+state.progress*.8;model.rotation.y=-.24+(state.progress-.5)*.24;renderer.render(scene,camera);canvas.dataset.rendered='true';}
  addEventListener('story:3d',e=>{state=e.detail;render();});new ResizeObserver(render).observe(slot);render();
 }catch(error){canvas.hidden=true;/* The original catalog poster remains visible when WebGL is unavailable. */}
}
