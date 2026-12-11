import * as THREE from "three"
import { OrbitControls } from "jsm/controls/OrbitControls.js";
import { summerisover} from "./Discos/SummerisoverLHD.js";
import { vietnamnight} from "./Discos/vietnamnight.js";
import { llhasadelashelaLaLlorona } from "./Discos/llhasadelashelaLaLlorona.js";
import { jeremiealbinotimesun } from "./Discos/jeremiealbinotimesun.js";
import { manuchaoclandestino } from "./Discos/manuchaoclandestino.js";
import { mdoutearsofinjustice } from "./Discos/mdoutearsofinjustice.js";
import { tommyskatalites } from "./Discos/tommyskatalites.js";
import { skegsstopheavy } from "./Discos/skegsstopheavy.js";
import { cancionessueltas } from "./Discos/cancionessueltas.js";
import { peteseeger } from "./Discos/peteseeger.js";
import { cinderwell } from "./Discos/cinderwell.js";
import { alohaonmars } from "./Discos/alohaonmars.js";
import { HobbiesfürdensozialenAbstiegbyTeamScheisse } from "./Discos/HobbiesfürdensozialenAbstiegbyTeamScheisse.js";
import { postregiment } from "./Discos/postregiment.js";
import { deadmooninthegraveyard } from "./Discos/deadmooninthegraveyard.js";
import { crimewaves } from "./Discos/crimewaves.js";
import { doverdevilcometome } from "./Discos/doverdevilcometome.js";
import { joydivisionunkonown } from "./Discos/joydivisionunkonown.js";
import { inthecardsMeteors } from "./Discos/inthecardsMeteors.js";
import { fourskinsthegood } from "./Discos/fourskinsthegood.js";
import { EVAII } from "./Discos/EVAII.js";
import { insomniomaqueta } from "./Discos/insomniomaqueta.js";
import { rapfrances } from "./Discos/rapfrances.js";
import { witchingwaves } from "./Discos/witchingwaves.js";
import { messerchupszombieshopping } from "./Discos/messerchupszombieshopping.js";
import { decontrol } from "./Discos/decontrol.js";
import { fightwar } from "./Discos/fightwar.js";
import { realitiesofwar } from "./Discos/realitiesofwar.js";
import { chilligonzalessolopiano } from "./Discos/chilligonzalessolopiano.js";
import { lesagamemnonzaurevoir } from "./Discos/lesagamemnonzaurevoir.js";
import { gotyeboardface } from "./Discos/gotyeboardface.js";
import { jimmieduckCypressGrove } from "./Discos/jimmieduckCypressGrove.js";
import { blackkeyselcamino } from "./Discos/blackkeyselcamino.js";
import { juanita } from "./Discos/juanitaylosfeos.js";
import { juanitaylosfeosnuevanumancia } from "./Discos/juanitaylosfeosnuevanumancia.js";
import { incababies } from "./Discos/incababies.js";
import { sweepingpromiseshunger } from "./Discos/sweepingpromiseshunger.js";
import { minorthreatdemo } from "./Discos/minorthreatdemo.js";
import { wholemistery } from "./Discos/wholemistery.js";
import { unhombresolo } from "./Discos/unhombresolo.js";
import { surfites } from "./Discos/surfites.js";
import { zaybx } from "./Discos/zaybx.js";
import { lastkindwords } from "./Discos/lastkindwords.js";
import { laniñadelapueblaimalways } from "./Discos/laniñadelapueblaimalways.js";
import { leyendatiempo } from "./Discos/leyendatiempo.js";
import { yellowgoat } from "./Discos/yellowgoat.js";
import { trashmetal1 } from "./Discos/trashmetal1.js";
import { trashmetal2 } from "./Discos/trashmetal2.js";
import { electricWar } from "./Discos/electricWar.js";
import { activemindstt } from "./Discos/activemindstt.js";
import { txacoli } from "./Discos/txacoli.js";
import { guerrasocial } from "./Discos/guerrasocial.js";
import { pussywhippedbikinikill } from "./Discos/pussywhippedbikinikill.js";
import { otanjodeles } from "./Discos/otanjodeles.js";
import { elcorazondelsapoImaginacion } from "./Discos/elcorazondelsapoImaginacion.js";
import { pipebomb } from "./Discos/pipebomb.js";
import { MOB47TillsDor } from "./Discos/MOB47TillsDor.js";
import { criminaltrapAnticimex } from "./Discos/criminaltrapAnticimex.js";
import { descanseenpazRDP } from "./Discos/descanseenpazRDP.js";
import { zorrasAsignaturas } from "./Discos/zorrasAsignaturas.js";
import { CriseCardiaque } from "./Discos/CriseCardiaque.js";
import { punkHourExp } from "./Discos/punkHourExp.js";
import { osees } from "./Discos/osees.js";
import { theratsdesperatered } from "./Discos/theratsdesperatered.js";
import { vivenWhau } from "./Discos/vivenWhau.js";
import { buskingProblems } from "./Discos/buskingProblems.js";
import { cumbiadejuventud } from "./Discos/cumbiadejuventud.js";
import { lovarititirobin } from "./Discos/lovarititirobin.js";
import { maratonico } from "./Discos/maratonico.js";
import { jambuAmazonia } from "./Discos/jambuAmazonia.js";
import { dancingDevilsDjibuti } from "./Discos/dancingDevilsDjibuti.js";
import { worldHour } from "./Discos/worldHour.js";
import { chambacu } from "./Discos/chambacu.js";
import { jlhookerwhiskey } from "./Discos/jlhookerwhiskey.js";
import { bobandlollipops } from "./Discos/bobandlollipops.js";
import { listaBego } from "./Discos/listaBego.js";
import { listaRene } from "./Discos/listaRene.js";

document.getElementById("next").onclick = function() {  functionNext(); };  
document.getElementById("star").onclick = function() {  functionStar(); };  
document.getElementById("fist").onclick = function() {  functionFight(); };  
const audioElement = document.querySelector("audio");
var song = document.getElementById("myAudio");
let randomScript = 0;
let randomNumber = 0;
let arrayTitle =[[],[],[]];
let priceDesc = document.getElementById('Cancion');
let musicOn = false;
let musicBego = false;
let musicRene = false;
let todalaMusica = false;
let numeroCaras = 0;
let puntoInicio = 0;
let puntoAleatorio1= 0;
let puntoAleatorio2= 0;
let puntoAleatorio3= 0;
let puntoAleatorio4= 0;
let puntoFinal = 0;
let geometriaInicio = false;
let geometriaGenerada = false;

const w = window.innerWidth;
const h = window.innerHeight;
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(w,h);
document.body.appendChild(renderer.domElement);


let fov = 100;
const aspect = w / h;
const near = 0.1;
const far = 10;
let camera = new THREE.PerspectiveCamera(fov, aspect, near, far)
camera.position.y = 2;
const scene =  new THREE.Scene();

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;

const geo = new THREE.IcosahedronGeometry(1.0,0);
const mat = new THREE.MeshStandardMaterial({
    color: 0xffff99,
    flatShading: true
})
const mesh = new THREE.Mesh(geo,mat);
scene.add(mesh);


const wireMat = new THREE.MeshBasicMaterial({
color:0xffffff,
wireframe: true
});
const wireMesh = new THREE.Mesh(geo,wireMat);
wireMesh.scale.setScalar(1.0001);
mesh.add(wireMesh);





let hemiLight = new THREE.HemisphereLight(0x0099ff,0xaa5500,0.1);
scene.add(hemiLight);

if ("mediaSession" in navigator) {
       navigator.mediaSession.setActionHandler("nexttrack", () => {
        
        if(musicBego==true)
        {
          BegoFunction();
          
        }
        if(todalaMusica==true)
        {
          
          BluesFunction();
          
        }
        if(musicRene==true)
        {
          //scene.remove(mesh);
          numeroCaras++;
          geometryGeneration()
          ReneFunction();
          
        }
        
  });
  }

  audioElement.addEventListener(
        "ended",
        () => 
      {
       
        if(musicBego==true)
        {
          lineStarGeneration();
          BegoFunction();
        }
        if(todalaMusica==true)
        {
          lineGeneration();
          BluesFunction();
        }
        if(musicRene==true)
        {
          //scene.remove(mesh);
          numeroCaras++;
          geometryGeneration()
          ReneFunction();
        }
   
      },
        
      );

function geometryGeneration(){
 

const geo2 = new THREE.IcosahedronGeometry(1.0,numeroCaras);
const mat2 = new THREE.MeshStandardMaterial({
    color: 0xffff99,
    flatShading: true
})
const mesh2 = new THREE.Mesh(geo2,mat2);
scene.add(mesh2);


const wireMat2 = new THREE.MeshBasicMaterial({
color:0xffffff,
wireframe: true
});
const wireMesh2 = new THREE.Mesh(geo2,wireMat2);
wireMesh2.scale.setScalar(1.0001);
mesh2.add(wireMesh2);



}

function octaGeneration(){
   if(geometriaGenerada == true){
    scene.remove(mesh2)
    scene.remove(wireMesh2)
    geometriaGenerada==false
  }
  const geometry = new THREE.OctahedronGeometry();
  const material2 = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
  const octahedron = new THREE.Mesh( geometry, material2 );
  scene.add( octahedron );
}


function lineGeneration(){
puntoAleatorio1 = Math.random();
puntoAleatorio2 = Math.random();
puntoAleatorio3 = Math.random();
puntoAleatorio4 = Math.random();

const material = new THREE.LineBasicMaterial( { color: 0xffffff } );
const points = [];
points.push( new THREE.Vector3( -2, puntoAleatorio1, puntoAleatorio2 ) );
points.push( new THREE.Vector3( -2, puntoAleatorio3, puntoAleatorio4 ) );

const geometry = new THREE.BufferGeometry().setFromPoints( points );
const line = new THREE.Line( geometry, material );
scene.add( line );


}

function lineStarGeneration(){
puntoAleatorio1 = Math.random();
puntoAleatorio2 = Math.random();
puntoAleatorio3 = Math.random();
puntoAleatorio4 = Math.random();

const material = new THREE.LineBasicMaterial( { color: 0xffff66 } );
const points = [];
points.push( new THREE.Vector3( 3, puntoAleatorio1, puntoAleatorio2 ) );
points.push( new THREE.Vector3( 3, puntoAleatorio3, puntoAleatorio4 ) );

const geometry = new THREE.BufferGeometry().setFromPoints( points );
const line = new THREE.Line( geometry, material );
scene.add( line );

}









function animate(t = 0) {
    requestAnimationFrame(animate);

    /*if(musicOn==true){
      
      if(musicBego==true)
      {
        
        camera.position.z -= 0.001;
      }
      if(todalaMusica==true){

      camera.position.z += 0.001;
      
      }
    }*/
    
    mesh.rotation.y = t * 0.0001;
    renderer.render(scene,camera);
    controls.update();
}
animate();

function functionNext(){ 
  

  
  lineGeneration();
  BluesFunction();
  musicOn=true;
  todalaMusica=true;
  musicBego=false;
  musicRene=false;
  
 }

 function functionStar(){  

 
  lineStarGeneration();

  BegoFunction();
  musicOn=true;
  todalaMusica=false;
  musicBego=true;
  musicRene=false;
  
 
 }

 function functionFight(){  

  

  if(geometriaInicio == false){
    scene.remove(mesh)
    geometriaInicio==true
  }
  numeroCaras++;
  geometryGeneration()
  geometriaGenerada=true;
  ReneFunction();
  musicOn=true;
  todalaMusica=false;
  musicBego=false;
  musicRene=true;

 }
 

 function BluesFunction(){
  
          randomScript = Math.floor(Math.random()*74);

          if(randomScript==0){arrayTitle = bobandlollipops};
          if(randomScript==1){arrayTitle=jlhookerwhiskey}
          if(randomScript==2){arrayTitle=worldHour}
          if(randomScript==3){arrayTitle=dancingDevilsDjibuti}
          if(randomScript==4){arrayTitle=chambacu}
          if(randomScript==5){arrayTitle=jambuAmazonia}
          if(randomScript==6){arrayTitle=maratonico}
          if(randomScript==7){arrayTitle=lovarititirobin}
          if(randomScript==8){arrayTitle=cumbiadejuventud}
          if(randomScript==9){arrayTitle = buskingProblems};
          if(randomScript==10){arrayTitle = vivenWhau};
          if(randomScript==11){arrayTitle = theratsdesperatered};
          if(randomScript==12){arrayTitle = osees};
          if(randomScript==13){arrayTitle = punkHourExp};
          if(randomScript==14){arrayTitle = CriseCardiaque};
          if(randomScript==15){arrayTitle = zorrasAsignaturas};
          if(randomScript==16){arrayTitle = descanseenpazRDP};
          if(randomScript==17){arrayTitle = criminaltrapAnticimex};
          if(randomScript==18){arrayTitle = MOB47TillsDor};
          if(randomScript==19){arrayTitle = pipebomb};
          if(randomScript==20){arrayTitle = elcorazondelsapoImaginacion};
          if(randomScript==21){arrayTitle = otanjodeles};
          if(randomScript==22){arrayTitle = pussywhippedbikinikill};
          if(randomScript==23){arrayTitle = guerrasocial};
          if(randomScript==24){arrayTitle = txacoli};
          if(randomScript==25){arrayTitle = activemindstt};
          if(randomScript==26){arrayTitle = electricWar};
          if(randomScript==27){arrayTitle = trashmetal1};
          if(randomScript==28){arrayTitle = trashmetal2};
          if(randomScript==29){arrayTitle = yellowgoat};
          if(randomScript==30){arrayTitle = leyendatiempo};
          if(randomScript==31){arrayTitle = laniñadelapueblaimalways};
          if(randomScript==32){arrayTitle = lastkindwords};
          if(randomScript==33){arrayTitle = zaybx};
          if(randomScript==34){arrayTitle = surfites};
          if(randomScript==35){arrayTitle = unhombresolo};
          if(randomScript==36){arrayTitle = wholemistery};
          if(randomScript==37){arrayTitle = minorthreatdemo};
          if(randomScript==38){arrayTitle = sweepingpromiseshunger};
          if(randomScript==39){arrayTitle = incababies};
          if(randomScript==40){arrayTitle = juanitaylosfeosnuevanumancia};
          if(randomScript==41){arrayTitle = blackkeyselcamino};
          if(randomScript==42){arrayTitle = jimmieduckCypressGrove};
          if(randomScript==43){arrayTitle = gotyeboardface};
          if(randomScript==44){arrayTitle = lesagamemnonzaurevoir};
          if(randomScript==45){arrayTitle = chilligonzalessolopiano};
          if(randomScript==46){arrayTitle = realitiesofwar};
          if(randomScript==47){arrayTitle = fightwar};
          if(randomScript==48){arrayTitle = messerchupszombieshopping};
          if(randomScript==49){arrayTitle = witchingwaves};
          if(randomScript==50){arrayTitle = rapfrances};
          if(randomScript==51){arrayTitle = insomniomaqueta};
          if(randomScript==52){arrayTitle = EVAII};
          if(randomScript==53){arrayTitle = fourskinsthegood};
          if(randomScript==54){arrayTitle = inthecardsMeteors};
          if(randomScript==55){arrayTitle = joydivisionunkonown};
          if(randomScript==56){arrayTitle = doverdevilcometome};
          if(randomScript==57){arrayTitle = crimewaves};
          if(randomScript==58){arrayTitle = deadmooninthegraveyard};
          if(randomScript==59){arrayTitle = postregiment};
          if(randomScript==60){arrayTitle = HobbiesfürdensozialenAbstiegbyTeamScheisse};
          if(randomScript==61){arrayTitle = alohaonmars};
          if(randomScript==62){arrayTitle = summerisover};
          if(randomScript==63){arrayTitle = cinderwell};
          if(randomScript==64){arrayTitle = decontrol};
          if(randomScript==65){arrayTitle = peteseeger};
          if(randomScript==66){arrayTitle = cancionessueltas};
          if(randomScript==67){arrayTitle = skegsstopheavy};
          if(randomScript==68){arrayTitle = tommyskatalites};
          if(randomScript==69){arrayTitle = mdoutearsofinjustice};
          if(randomScript==70){arrayTitle = manuchaoclandestino};
          if(randomScript==71){arrayTitle = llhasadelashelaLaLlorona};
          if(randomScript==72){arrayTitle = jeremiealbinotimesun};
          if(randomScript==73){arrayTitle = vietnamnight};
          if(randomScript==74){arrayTitle = juanita};
          
                    
                    randomNumber = Math.floor(Math.random()*arrayTitle[0].length);
                    navigator.mediaSession.metadata = new MediaMetadata({
                    title: arrayTitle[0][randomNumber],
                    artist: "Nervous Wreck Radio - Garage",
                    album: "",
                    artwork: [{ src: arrayTitle[2][randomNumber] }],
                  });
          
                    audioElement.src= arrayTitle[1][randomNumber];
                    audioElement.play();
                    document.title = arrayTitle[0][randomNumber];
                    priceDesc.innerHTML = arrayTitle[0][randomNumber];
                    
  
            
        }

         function BegoFunction(){
  
          arrayTitle = listaBego
               
                    randomNumber = Math.floor(Math.random()*arrayTitle[0].length);
                    navigator.mediaSession.metadata = new MediaMetadata({
                    title: arrayTitle[0][randomNumber],
                    artist: "Temazos",
                    album: "",
                    artwork: [{ src: arrayTitle[2][randomNumber] }],
                  });
          
                    audioElement.src= arrayTitle[1][randomNumber];
                    audioElement.play();
                    document.title = arrayTitle[0][randomNumber];
                    priceDesc.innerHTML = arrayTitle[0][randomNumber];
                    
  
            
        }

         function ReneFunction(){
  
          arrayTitle = listaRene
               
                    randomNumber = Math.floor(Math.random()*arrayTitle[0].length);
                    navigator.mediaSession.metadata = new MediaMetadata({
                    title: arrayTitle[0][randomNumber],
                    artist: "Rap Dragon Ball",
                    album: "",
                    artwork: [{ src: arrayTitle[2][randomNumber] }],
                  });
          
                    audioElement.src= arrayTitle[1][randomNumber];
                    audioElement.play();
                    document.title = arrayTitle[0][randomNumber];
                    priceDesc.innerHTML = arrayTitle[0][randomNumber];
                    
  
            
        }

 
 
      //Punk - Huggy Waggy dropbox

      
      
      

      

      
      
      

       
      

       

       

      

      
      

      

      

      






      

      


      