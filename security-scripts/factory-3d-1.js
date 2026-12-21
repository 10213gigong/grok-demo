
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
(() => {
 const stage=document.getElementById("stage"),loading=document.getElementById("loading");
 const detail=document.getElementById("detail"),list=document.getElementById("equipmentList");
 const descriptions={
  robot:{name:"산업용 로봇",type:"자동화 · 이송",role:"반복 작업, 부품 이송, 조립 보조 등 자동화 작업을 수행하는 설비입니다.",location:"조립 셀 중앙",process:"부품 투입 → 자동 작업 → 다음 공정 이송"},
  conveyor:{name:"컨베이어",type:"공정 간 이송",role:"작업물과 부품을 공정 사이에서 일정한 경로로 이동시키는 이송 설비입니다.",location:"생산 라인 중앙",process:"투입 → 공정 이동 → 배출"},
  press:{name:"프레스 설비",type:"성형 · 가공",role:"금형과 압력을 이용해 소재의 형상이나 치수를 가공하는 설비를 단순화해 표현했습니다.",location:"가공 구역",process:"소재 투입 → 가공 → 제품 배출"},
  inspection:{name:"검사 장비",type:"품질 확인",role:"제품의 외관이나 치수 등 품질 항목을 확인하는 검사 공정을 나타냅니다.",location:"라인 후단",process:"제품 투입 → 검사 → 합격·확인"},
  storage:{name:"부품 랙",type:"자재 보관",role:"생산에 필요한 부품과 자재를 구분해 보관하는 적치 공간입니다.",location:"자재 구역",process:"입고 → 보관 → 피킹·공급"},
  control:{name:"제어 패널",type:"상태 모니터링",role:"설비 운전 상태와 주요 제어 항목을 확인하는 조작·모니터링 장치입니다.",location:"운영 구역",process:"상태 확인 → 운전 조건 설정 → 모니터링"}
 };
 let renderer,scene,camera,raycaster,pointer,root,selected=null,autoRotate=false,raf=0;
 let theta=Math.PI/4,phi=1.08,radius=20,target=new THREE.Vector3(0,1.3,0);
 let dragging=false,lastX=0,lastY=0,pointerMoved=false;
 const tourOrder=["storage","press","robot","conveyor","inspection","control"];let tourIndex=-1;
 const clickable=[];
 const mat=(color,roughness=.75,metalness=.05)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
 const materials={floor:mat("#cbd2d8"),wall:mat("#e7ebef"),dark:mat("#3d4754"),blue:mat("#537da8"),blue2:mat("#83a8c9"),orange:mat("#e4a04c"),yellow:mat("#e5c45d"),green:mat("#5b9a82"),white:mat("#f4f5f6"),belt:mat("#343c47"),glass: new THREE.MeshStandardMaterial({color:"#8fb8cb",transparent:true,opacity:.38,roughness:.2})};
 function box(parent,name,pos,size,material,opts={}){const mesh=new THREE.Mesh(new THREE.BoxGeometry(...size),material.clone());mesh.position.set(...pos);mesh.castShadow=true;mesh.receiveShadow=true;mesh.name=name;parent.add(mesh);return mesh;}
 function cylinder(parent,pos,rTop,rBottom,height,material,segments=16){const m=new THREE.Mesh(new THREE.CylinderGeometry(rTop,rBottom,height,segments),material.clone());m.position.set(...pos);m.castShadow=true;parent.add(m);return m;}
 function addClickable(id,group){group.userData.equipmentId=id;clickable.push(group);root.add(group);}
 function buildFactory(){
  root=new THREE.Group();scene.add(root);
  box(root,"floor",[0,-.18,0],[17,.35,12],materials.floor);
  const grid=new THREE.GridHelper(17,34,"#aeb8c2","#dce1e5");grid.position.y=.005;root.add(grid);
  // Floor safety lanes and marked work cells
  for(let z of [-3.7,3.7])box(root,"floor marking",[0,.012,z],[15,.025,.07],materials.yellow);
  for(let x of [-7.5,7.5])box(root,"floor marking",[x,.012,0],[.07,.025,7.4],materials.yellow);
  // Low back wall and side wall keep an open showroom cutaway view
  box(root,"back wall",[0,2.2,-6],[17,.15,.18],materials.wall);
  box(root,"left wall",[-8.5,2.2,0],[.18,.15,12],materials.wall);
  // Structural columns and overhead beams
  for(let x of [-7.8,-3.9,0,3.9,7.8])for(let z of [-5.5,5.5])box(root,"column",[x,1.7,z],[.18,3.4,.18],materials.white);
  box(root,"roof beam",[0,3.35,-5.5],[16,.22,.22],materials.dark);
  box(root,"roof beam",[0,3.35,5.5],[16,.22,.22],materials.dark);
  // Press machine
  const press=new THREE.Group();press.position.set(-5,0,-2.3);
  box(press,"press base",[0,.48,0],[2.25,.9,1.8],materials.blue);
  box(press,"press table",[0,1.02,0],[1.8,.16,1.45],materials.dark);
  box(press,"press frame",[-.72,2,0],[.25,2,.25],materials.blue2);box(press,"press frame",[.72,2,0],[.25,2,.25],materials.blue2);
  box(press,"press top",[0,3,0],[1.7,.25,1.3],materials.blue);
  box(press,"press ram",[0,2.15,0],[.7,.95,.65],materials.orange);
  box(press,"press guard",[0,1.65,.76],[1.9,1.25,.08],materials.glass);
  addClickable("press",press);
  // Robot arm cell
  const robot=new THREE.Group();robot.position.set(-1.6,0,-1.8);
  box(robot,"robot pedestal",[0,.28,0],[1,.55,1],materials.dark);
  cylinder(robot,[0,.85,0],.48,.48,.65,materials.orange);
  const arm1=box(robot,"robot lower arm",[0,1.55,0],[.48,1.25,.48],materials.orange);arm1.rotation.z=-.25;
  cylinder(robot,[-.18,2.18,0],.25,.25,.3,materials.dark);
  const arm2=box(robot,"robot upper arm",[.35,2.55,0],[.38,1.05,.38],materials.orange);arm2.rotation.z=.65;
  cylinder(robot,[.68,2.98,0],.18,.18,.24,materials.dark);
  box(robot,"robot tool",[.83,3.17,0],[.18,.5,.18],materials.blue);
  addClickable("robot",robot);
  // Conveyor line
  const conveyor=new THREE.Group();conveyor.position.set(2,0,.2);
  box(conveyor,"conveyor frame",[0,.78,0],[6.6,.25,1.05],materials.dark);
  box(conveyor,"conveyor belt",[0,.94,0],[6.35,.08,.92],materials.belt);
  for(let x=-2.9;x<=2.91;x+=.55){cylinder(conveyor,[x,.78,-.43],.09,.09,.12,materials.dark,12).rotation.x=Math.PI/2;cylinder(conveyor,[x,.78,.43],.09,.09,.12,materials.dark,12).rotation.x=Math.PI/2;}
  for(let x of [-2.8,0,2.8])box(conveyor,"conveyor support",[x,.36,0],[.16,.75,.85],materials.blue2);
  for(let x of [-2.1,-.3,1.5]){const product=box(conveyor,"workpiece",[x,1.15,0],[.52,.32,.48],materials.orange);product.rotation.y=.1;}
  addClickable("conveyor",conveyor);
  // Inspection station
  const inspection=new THREE.Group();inspection.position.set(5.3,0,-2.25);
  box(inspection,"inspection base",[0,.65,0],[1.9,1.2,1.65],materials.green);
  box(inspection,"inspection table",[0,1.3,0],[2.1,.15,1.8],materials.dark);
  box(inspection,"inspection arch",[-.4,2.2,0],[.14,1.65,.16],materials.blue);
  box(inspection,"inspection arch",[.4,2.2,0],[.14,1.65,.16],materials.blue);
  box(inspection,"inspection bridge",[0,3.02,0],[.95,.14,.18],materials.blue);
  cylinder(inspection,[0,2.82,0],.13,.13,.3,materials.orange);
  addClickable("inspection",inspection);
  // Storage rack
  const storage=new THREE.Group();storage.position.set(-5.9,0,3.6);
  for(let x of [-1.1,1.1])for(let z of [-.45,.45])box(storage,"rack post",[x,1.35,z],[.12,2.7,.12],materials.blue);
  for(let y of [.55,1.4,2.25]){box(storage,"rack shelf",[0,y,0],[2.35,.12,1.1],materials.dark);for(let x of [-.68,0,.68]){const crate=box(storage,"stored bin",[x,y+.26,0],[.54,.42,.72],materials.orange);}}
  addClickable("storage",storage);
  // Control panel
  const control=new THREE.Group();control.position.set(5.7,0,3.6);
  box(control,"control cabinet",[0,1.1,0],[1.35,2.2,.75],materials.white);
  box(control,"control screen",[0,1.65,.39],[.86,.58,.06],materials.dark);
  box(control,"screen display",[0,1.66,.43],[.7,.4,.02],materials.blue2);
  for(let i=0;i<3;i++)cylinder(control,[-.35+i*.35,1.05,.4],.07,.07,.08,i===0?materials.green:materials.orange,12).rotation.x=Math.PI/2;
  addClickable("control",control);
  // Safety posts and work area partitions
  for(let x of [-3.2,1.4,4.3]){cylinder(root,[x,.55,4.8],.09,.09,1.1,materials.yellow,12);cylinder(root,[x,.55,-4.8],.09,.09,1.1,materials.yellow,12);}
  const ambient=new THREE.HemisphereLight("#ffffff","#8392a4",2.1);scene.add(ambient);
  const sun=new THREE.DirectionalLight("#ffffff",2.4);sun.position.set(-7,12,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
 }
 function updateCamera(){camera.position.set(target.x+radius*Math.sin(phi)*Math.sin(theta),target.y+radius*Math.cos(phi),target.z+radius*Math.sin(phi)*Math.cos(theta));camera.lookAt(target);}
 function select(id){
  selected=id;
  document.querySelectorAll(".equip-btn").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.id===id)));
  const d=descriptions[id];if(!d)return;
  detail.innerHTML='<div class="eyebrow">EQUIPMENT INFORMATION</div><h3>'+d.name+'</h3><p>'+d.role+'</p><dl><dt>설비 유형</dt><dd>'+d.type+'</dd><dt>배치 구역</dt><dd>'+d.location+'</dd><dt>공정 흐름</dt><dd>'+d.process+'</dd></dl>';
  clickable.forEach(g=>{g.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive)o.material.emissive.set(g.userData.equipmentId===id?"#39306d":"#000000");o.material.emissiveIntensity=g.userData.equipmentId===id ? 0.55 : 0;});});
 }
 function animate(){raf=requestAnimationFrame(animate);if(autoRotate&&!dragging){theta+=.0018;updateCamera();}renderer.render(scene,camera);}
 try{
  scene=new THREE.Scene();scene.background=new THREE.Color("#dce8f3");scene.fog=new THREE.Fog("#dce8f3",25,48);
  camera=new THREE.PerspectiveCamera(42,stage.clientWidth/stage.clientHeight,.1,100);renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(stage.clientWidth,stage.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
  stage.insertBefore(renderer.domElement,loading);raycaster=new THREE.Raycaster();pointer=new THREE.Vector2();buildFactory();updateCamera();loading.classList.add("hidden");animate();
 }catch(error){loading.textContent="3D 화면을 시작하지 못했습니다. WebGL 지원 여부와 브라우저 설정을 확인하십시오.";console.error(error);}
 function resize(){if(!renderer)return;const w=stage.clientWidth,h=stage.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}
 window.addEventListener("resize",resize);
 renderer?.domElement.addEventListener("pointerdown",e=>{dragging=true;pointerMoved=false;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
 renderer?.domElement.addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;if(Math.abs(dx)+Math.abs(dy)>2)pointerMoved=true;theta-=dx*.006;phi=Math.max(.25,Math.min(1.48,phi+dy*.006));lastX=e.clientX;lastY=e.clientY;updateCamera();});
 renderer?.domElement.addEventListener("pointerup",e=>{if(!dragging)return;dragging=false;if(!pointerMoved){const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(clickable,true);let node=hits[0]?.object;while(node&&!node.userData.equipmentId)node=node.parent;if(node)select(node.userData.equipmentId);}});
 renderer?.domElement.addEventListener("wheel",e=>{e.preventDefault();radius=Math.max(9,Math.min(32,radius+e.deltaY*.012));updateCamera();},{passive:false});
 renderer?.domElement.addEventListener("pointercancel",()=>{dragging=false;});
 renderer?.domElement.addEventListener("keydown",e=>{
  const step=.12;
  if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","Home"].includes(e.key))e.preventDefault();
  if(e.key==="ArrowLeft")theta-=step;
  else if(e.key==="ArrowRight")theta+=step;
  else if(e.key==="ArrowUp")phi=Math.max(.25,phi-step);
  else if(e.key==="ArrowDown")phi=Math.min(1.48,phi+step);
  else if(e.key==="+"||e.key==="=")radius=Math.max(9,radius-1.5);
  else if(e.key==="-")radius=Math.min(32,radius+1.5);
  else if(e.key==="Home"){theta=Math.PI/4;phi=1.08;radius=20;target.set(0,1.3,0);}
  updateCamera();
 });
 list.addEventListener("click",e=>{const btn=e.target.closest("[data-id]");if(btn)select(btn.dataset.id);});
 document.getElementById("resetView").addEventListener("click",()=>{theta=Math.PI/4;phi=1.08;radius=20;target.set(0,1.3,0);updateCamera();});
 document.getElementById("tourStep").addEventListener("click",e=>{tourIndex=(tourIndex+1)%tourOrder.length;const id=tourOrder[tourIndex],group=clickable.find(g=>g.userData.equipmentId===id);if(group){select(id);target.set(group.position.x,1.2,group.position.z);theta=Math.PI/4;phi=.95;radius=11;updateCamera();}e.currentTarget.textContent="다음 설비 안내 ("+(tourIndex+1)+"/"+tourOrder.length+")";if(tourIndex===tourOrder.length-1)e.currentTarget.textContent="공정 안내 처음부터";});
 document.getElementById("topView").addEventListener("click",()=>{theta=0;phi=.22;radius=22;target.set(0,0,0);updateCamera();});
 document.getElementById("zoomIn").addEventListener("click",()=>{radius=Math.max(9,radius-2);updateCamera();});
 document.getElementById("zoomOut").addEventListener("click",()=>{radius=Math.min(32,radius+2);updateCamera();});
 document.getElementById("rotateToggle").addEventListener("click",e=>{autoRotate=!autoRotate;e.currentTarget.textContent=autoRotate?"자동 회전 끄기":"자동 회전 켜기";e.currentTarget.setAttribute("aria-pressed",String(autoRotate));});
 select("robot");
})();
}).catch(error=>{const loading=document.getElementById("loading");if(loading){loading.textContent="3D 모델을 불러오지 못했습니다. 네트워크 연결 또는 WebGL 지원을 확인하십시오.";loading.style.pointerEvents="auto";}console.error(error);});
