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
          sphereGeneration()
          BluesFunction();
          
        }
        if(musicRene==true)
        {
          scene.remove(mesh);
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
          
          BegoFunction();
        }
        if(todalaMusica==true)
        {
          //sphereGeneration()
          BluesFunction();
        }
        if(musicRene==true)
        {
          scene.remove(mesh);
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
  


  if(geometriaInicio=false)
  {
    scene.remove(mesh);
    geometriaInicio=true;
  }
  
  octaGeneration();
  BluesFunction();
  musicOn=true;
  todalaMusica=true;
  musicBego=false;
  musicRene=false;
  
 }

 function functionStar(){  

  camera.position.z = 1;

   if(geometriaInicio=false)
  {
    scene.remove(mesh);
    geometriaInicio=true;
  }

  BegoFunction();
  musicOn=true;
  todalaMusica=false;
  musicBego=true;
  musicRene=false;
  
 
 }

 function functionFight(){  

  camera.position.y = 1;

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

        const listaRene = [
        [
          "Dragon Ball GT Rap - Porta",
          "Dragon Ball Rap - Porta",
          "Dragon Ball Rap 1.5 - Porta",
          "Dragon Ball Rap Super  - Porta",
          "Dragon Ball Super Broly Rap - Porta",
          "Rap de Gohan - Doblecero",
          "Goku vs Jiren - Doblecero",
          
          
        ],
        [
        "https://www.dropbox.com/scl/fi/ignjvy7l0y2wkg2wta646/Dragon-Ball-GT-Rap-Porta.mp3?rlkey=bfdixegcbgzrksn1ahyuqlzvt&st=qlrs393y&dl=1",
        "https://www.dropbox.com/scl/fi/tu09r0lbynbcz7fae3zzf/Dragon-Ball-Rap-Porta.mp3?rlkey=csg9yaez3x19gqltyde5ohb6q&st=tmrnsr1c&dl=1",
        "https://www.dropbox.com/scl/fi/d690ol1b2r77kbdph88ot/Dragon-Ball-Rap-1.5_spotdown.org.mp3?rlkey=1t1pphaeljdb6wxwd000hf8ik&st=cw5wrm8f&dl=1",
        "https://www.dropbox.com/scl/fi/4nng83hsqs9o21fiz802t/Dragon-Ball-Rap-Super-Porta.mp3?rlkey=j291yyb2b2gqddtvbjfw74ojo&st=vuzcgej3&1l=1",
        "https://www.dropbox.com/scl/fi/yltswitci9is47cnrcu7t/Dragon-Ball-Super-Broly-Rap-Porta.mp3?rlkey=w1my3tqncsyq3sirws30b8lm8&st=ar3hm63y&dl=1",
        "https://www.dropbox.com/scl/fi/cs0iqwwo98u05quzm89k5/Rap-de-Gohan-Doblecero.mp3?rlkey=56poigpjdvg40mjz054gtuxkz&st=375200fl&dl=1",
        "https://www.dropbox.com/scl/fi/lboc89q1cgxka9m2zzgn9/Goku-Vs-Jiren-Rap-Porta.mp3?rlkey=6ris1mzdxdzk95eemm9qv5r3u&st=awggh1i8&dl=1",
        
        
        ],
        [
        "https://www.dropbox.com/scl/fi/kbuhscw8hpisysxr0h66g/goku.jpg?rlkey=luwww1i7smsq8nuu0vzdcgk6x&st=7suuwiur&dl=1",
        "https://www.dropbox.com/scl/fi/kbuhscw8hpisysxr0h66g/goku.jpg?rlkey=luwww1i7smsq8nuu0vzdcgk6x&st=7suuwiur&dl=1",
        "https://www.dropbox.com/scl/fi/kbuhscw8hpisysxr0h66g/goku.jpg?rlkey=luwww1i7smsq8nuu0vzdcgk6x&st=7suuwiur&dl=1",
        "https://www.dropbox.com/scl/fi/kbuhscw8hpisysxr0h66g/goku.jpg?rlkey=luwww1i7smsq8nuu0vzdcgk6x&st=7suuwiur&dl=1",
        "https://www.dropbox.com/scl/fi/kbuhscw8hpisysxr0h66g/goku.jpg?rlkey=luwww1i7smsq8nuu0vzdcgk6x&st=7suuwiur&dl=1",
        "https://www.dropbox.com/scl/fi/kbuhscw8hpisysxr0h66g/goku.jpg?rlkey=luwww1i7smsq8nuu0vzdcgk6x&st=7suuwiur&dl=1",
        "https://www.dropbox.com/scl/fi/kbuhscw8hpisysxr0h66g/goku.jpg?rlkey=luwww1i7smsq8nuu0vzdcgk6x&st=7suuwiur&dl=1",
        
       
  
      ] 
      ];

 const listaBego = [
    [
      //Dropbox Marceline Chicle
       "A la huelga - Rolando Alarcon", 
       "About a girl - Nirvana", 
       "Adios reina mía - Eskorbuto",
       "Al cantar - Platero y Tú",
       "All the things she said - T.A.T.U.",
       "American idiot - Green Day",
       "Alucinante - Platero y tu",
       "Ama, ama, ama y ensancha el alma - Extremoduro",
       "Amanece - Chicharrica",

       "Baila morena - Maná Zucchero",
       "Blackbird - The Beatles",
       "Blitzkrieg Bop - Ramones",
       "Boulevard of Broken Dreams - Green Day",
       "Bribriblibli - Extremoduro",

       "Bubamara - Goran Bregovic",
       "Buscando una luna - Extremoduro",
       "California Dreamin´ - The Mamas and The Papas",
       "Carne para la picadora - La polla records",
       "Cerebros destruidos - Eskorbuto",

       "Cigarrito - Platero y Tú",
       "Clint Eastwood - Gorillaz",
       "Come As You Are - Nirvana",
       "Come Together - The Beatles",
       "Corazón de mimbre - Marea",

       "Cotton Fields - Creedence Clerwater Revival",
       "Creep - Radiohead",
       "Cuidado - Eskorbuto",
       "Don't Let Me Down - The Beatles",
       "Don´t look back in anger - Oasis",

       "Dreams - The Cranberries",
       "Dulce introducción al caos - Extremoduro",
       "El roce de tu cuerpo - Platero y Tú",
       "Ellos dicen mierda - La Polla Records",
       "Enamorado de la muerte - RIP",

       "Entre dos tierras - Heroes del Silencio",
       "Feel Good Inc. - Gorillaz",
       "Friday I´m in love - The Cure",
       "Gallo negro, gallo rojo - Chicho Sanchez Ferlosio",
       "Golfa - Extremoduro",

       "Good riddance - Green Day",
       "Have You Ever Seen The Rain - Creedence Clerwater Revival",
       "Heart of gold - Neil Young",
       "Historia triste - Eskorbuto",
       "Hotel california - Gipsy Kings",

       "Indian Summer - The Doors",
       "Ines - Boikot",
       "Jesucristo García - Extremoduro",
       "Just my imagination - The Cranberries",
       "Kalasnjikov - Goran Bregovic",

       "Kualquier dia - Piperrak",
       "La isla bonita - Madonna",
       "La vereda de la puerta de atras - Extremoduro",
       "Lambada - Kaoma",
       "Lithium - Nirvana",

       "Little by little - Oasis",
       "Locura transitoria - Extremoduro",
       "Lola - Cicatriz",
       "London Calling - The Clash",
       "Losing my religion - R.E.M.",

       "Lounge Act - Nirvana",
       "Lupita en la selva y el doctor - Chicha Libre",
       "Maldito Duende - Heroes del Silencio",
       "Mar adentro - Heroes del Silencio",
       "Mi espiritu imperecedero - Extremoduro",
       
       "Mierda de ciudad - Kortatu",
       "Mrs. Robinson - Simon & Garfunkel",
       "Mucha policía, poca diversión - Eskorbuto",
       "No puedes dejer el Punk - Asto Pituak",
       "No somos nada - La Polla Records",

       "Numb - Linkin Park",
       "Old Man - Neil Young",
       "Otra noche - Kaotiko",
       "P'aquí, p'allá - La Fuga",
       "Primavera en la selva - Chicha Libre",

       "Psycho Killer - Talking Heads",
       "Rojitas - Extrechinato y Tu",
       "Salgo a la calle - Elektroduendes",
       "Salir - Extremoduro",
       "Sará perche ti amo - Ricchi E Poveri",

       "She´s Electric - Oasis",
       "Somebody that I used to know - Gotye",
       "Something in the way - Nirvana",
       "Sonido Amazonico - Chicha Libre",
       "Starman - David Bowie",

       "Sucede - Extremoduro",
       "The man who sold the world - Nirvana",
       "The passenger - Iggy Pop",
       "Toxicity - System of a Down",
       "Tras la barra - Platero y Tú",

       "Twist and shout - The Beatles",
       "Txus - La Polla Records",
       "Volar - ?",
       "Where is my mind - Pixies",
       "Ya no quedan mas cojones - Eskorbuto",

       "Zombie - The Cranberries",

         /* "Love Street - The Doors", 
          "Heart Shaped Box - Nirvana",
          "In Bloom - Nirvana",
          "Hey Bulldog - The Beatles",
          "Please Mr Postman - The Beatles",
          "Here Comes The Sun - The Beatles",
        
          "Suzie Q. - Creedence Clerwater Revival",
          "I Heard It Through The Grapevine - Creedence Clerwater Revival",

          "Lemon Tree - Fool´s Garden",
          "Beat It - Michael Jackson",
          "Black or White - Michael Jackson",
          "Billie Jean - Michael Jackson",
          "Thriller - Michael Jackson",
          
          "Smells Like Teen Spirit - Nirvana",
          "Don´t speak - No Doubt",
          "El roce de tu cuerpo - Platero y Tú",
          
          
          
          "Indian Summer - The Doors",
          "Kualquier dia - Piperrak",
          "La mala reputación - Paco Ibañez",
          "La paloma de la paz - Chicho Sanchez Ferlosio",
          "La rabia y los sueños - Habeas Corpus",
          "La sirena varada - Heroes del Silencio",

          */
       
    ],
    [
        "https://www.dropbox.com/scl/fi/926e4eeyjqivu381y2x8m/A-la-Huelga_spotdown.org.mp3?rlkey=9444unizufdg91mc8h9jxqsaf&st=zo8i2gm7&dl=1",
        "https://www.dropbox.com/scl/fi/abissmwlqx9zhfmm6yzyw/About-A-Girl_spotdown.org.mp3?rlkey=4zxu0b6s1gvjkhil1azle6ekc&st=y6n31k95&dl=1",
        "https://www.dropbox.com/scl/fi/hx6igdfki3jbjpx31xqsk/Adios-Reina-Mia_spotdown.org.mp3?rlkey=ifpgzj3gczpy63g7poiv8ls5e&st=8iwvria7&dl=1",
        "https://www.dropbox.com/scl/fi/cs40h3y0kjody4tx9awdb/Al-cantar_spotdown.org.mp3?rlkey=n0nvp115r9wwox1oxwzwosfpi&st=h14n1awv&dl=1",
        "https://www.dropbox.com/scl/fi/f91ro09iq7h7buju8gai8/American-Idiot_spotdown.org.mp3?rlkey=ata5wx9qxgfhreizq3acxuyu6&st=70wg9nip&dl=1",
        "https://www.dropbox.com/scl/fi/s9jaher65fpzh4z0ks5oc/Alucinante_spotdown.org.mp3?rlkey=4143on8t5f70hncwa9jehcc9i&st=8p6v5w48&dl=1",
        "https://www.dropbox.com/scl/fi/s9jaher65fpzh4z0ks5oc/Alucinante_spotdown.org.mp3?rlkey=4143on8t5f70hncwa9jehcc9i&st=8p6v5w48&dl=1",
        "https://www.dropbox.com/scl/fi/pd4n6nk8dx3w6firjti6o/Ama-ama-ama-y-ensancha-el-alma-Versi-n-2004_spotdown.org.mp3?rlkey=dr48q69m34eucjq5x6st48imn&st=0oav0ps2&dl=1",
        "https://www.dropbox.com/scl/fi/paotf157pdveic29qubpo/Amanece_spotdown.org.mp3?rlkey=z0r9ywpc07bspt0lzb1uh9n41&st=43v6p0nv&dl=1",

        "https://www.dropbox.com/scl/fi/akig727uvwmcqek54jcpv/Baila-Morena_spotdown.org.mp3?rlkey=i9bg9tatk587j4w28y1si1cwh&st=in8evg0s&dl=1",
        "https://www.dropbox.com/scl/fi/0g42yrg63uso13fnx771l/Blackbird-Remastered-2009_spotdown.org.mp3?rlkey=bqosof23et3ax2q7ejglwhbo6&st=v2lso2o6&dl=1",
        "https://www.dropbox.com/scl/fi/ebjrrqv05hrpq0kewhwh6/Blitzkrieg-Bop-2016-Remaster_spotdown.org.mp3?rlkey=0p0yoj5dhm22ez7w0jzsuga48&st=11p95j4w&dl=1",
        "https://www.dropbox.com/scl/fi/aiboa64fvbmjwl4msc839/Boulevard-of-Broken-Dreams_spotdown.org.mp3?rlkey=08qw70rv1yulqne9hpga5i8vs&st=urc48wmt&dl=1",
        "https://www.dropbox.com/scl/fi/xw95r2d8t8ly0pl6thj9b/Bribriblibli-Versi-n-2004_spotdown.org.mp3?rlkey=ad5ibenqyrh70jj12a4r95nxa&st=l97kzs1t&dl=1",

        "https://www.dropbox.com/scl/fi/8a2w3wgo4rkxtvctoumfl/Bubamara-Main-Version-_spotdown.org.mp3?rlkey=j39mzq1dz1xzhwkvn6g3b1o56&st=kew9zoki&dl=1",
        "https://www.dropbox.com/scl/fi/ypwi0kw5bic1gndxx613x/Buscando-una-luna_spotdown.org.mp3?rlkey=lqxqks2ol700d1e3fdllq16z4&st=55xht3af&dl=1",
        "https://www.dropbox.com/scl/fi/pvsxictmhanr6u1pbp93j/California-Dreamin-Single-Version_spotdown.org.mp3?rlkey=08hzkbqml88xb945ud91z9kxk&st=263sfyji&dl=1",
        "https://www.dropbox.com/scl/fi/1i4h6bmo1xwp8vqv812ud/Carne-para-la-Picadora_spotdown.org.mp3?rlkey=xidzw36u551f853yn9asm7ijw&st=0asfdrh5&dl=1",
        "https://www.dropbox.com/scl/fi/ambs9i4xk0d27896m9y3z/Cerebros-Destruidos_spotdown.org.mp3?rlkey=sndag9941z4xv8ybg468qtw55&st=zmdcc4pl&dl=1",

        "https://www.dropbox.com/scl/fi/l5awkgfz6t6w9adnfxg5k/Cigarrito_spotdown.org.mp3?rlkey=8mf1wyte8fcvm247fdorkphi4&st=nf8m5agl&dl=1",
        "https://www.dropbox.com/scl/fi/nfg9h6rumsi084oarhdkq/Clint-Eastwood_spotdown.org.mp3?rlkey=c158nd8ebckhcxwvow7ll62mv&st=snsypi9h&dl=1",
        "https://www.dropbox.com/scl/fi/fddbqdht88rdvmwmby2ff/Come-As-You-Are_spotdown.org.mp3?rlkey=1wny39rv2bnmoifdjq71kdyt5&st=c2r4d78f&dl=1",
        "https://www.dropbox.com/scl/fi/3k572l9wpjk09jkd62fh2/Come-Together-Remastered-2009_spotdown.org.mp3?rlkey=x1m73tu1pxz89b9rsm9qhetu6&st=ipibrfjx&dl=1",
        "https://www.dropbox.com/scl/fi/p9gmrz2zwcyqdvkj6r2ug/Coraz-n-de-Mimbre_spotdown.org.mp3?rlkey=no8stolkgmaarvotrqrd1p73g&st=o9ek4tbu&dl=1",

        "https://www.dropbox.com/scl/fi/vbmh29jbxtopgra8kdemm/Cotton-Fields_spotdown.org.mp3?rlkey=dsi6w42rj7indz556jbx86a5o&st=xjkoud3w&dl=1",
        "https://www.dropbox.com/scl/fi/am1uxmgdnvd7zs1lkionq/Creep_spotdown.org.mp3?rlkey=04u2nqc816ca317r9hqrph3jj&st=s202b54c&dl=1",
        "https://www.dropbox.com/scl/fi/ydmokd2n02i43y6oh40wa/Cuidado_spotdown.org.mp3?rlkey=9wi913ga6r30ihpl78b4oqubm&st=301oz1s3&dl=1",
        "https://www.dropbox.com/scl/fi/mxb3c4iiwl7h3zrs3w9e0/Don-t-Let-Me-Down-Remastered-2009_spotdown.org.mp3?rlkey=a7yc6gttt1h2puntecwhr3gd1&st=jtuhrtr8&dl=1",
        "https://www.dropbox.com/scl/fi/4nym89oqcg5qlsv7d7rc9/Don-t-Look-Back-In-Anger-Remastered_spotdown.org.mp3?rlkey=xbjy8ejqecge0xwub0agrnia9&st=v295a063&dl=1",

        "https://www.dropbox.com/scl/fi/9n5zlk1xs8uhq2p07ziit/Dreams_spotdown.org.mp3?rlkey=twf7m6w1u2xxq8vt7g1s90cky&st=0hkavrbj&dl=1",
        "https://www.dropbox.com/scl/fi/e5nef2elokvdfbdf4mnov/Dulce-introducci-n-al-caos_spotdown.org.mp3?rlkey=miyfcuxi6mth9w4q470kguuzh&st=08lgc2y0&dl=1",
        "https://www.dropbox.com/scl/fi/juq0vwkpap7i2r719iswh/El-roce-de-tu-cuerpo_spotdown.org.mp3?rlkey=9v7v376dpsji1izvomvdyrpkq&st=8y46x0hs&dl=1",
        "https://www.dropbox.com/scl/fi/k42bqqu30821xpfom1ibw/Ellos-Dicen-Mierda_spotdown.org.mp3?rlkey=654pcagl8c4wem4p0cxqm6wb2&st=fkknsly8&dl=1",
        "https://www.dropbox.com/scl/fi/yvm6uropar2n5aw14zbe4/Enamorado-de-la-Muerte_spotdown.org.mp3?rlkey=yo197jla2bkdoaga1z7qozcqy&st=jkmrtvue&dl=1",

        "https://www.dropbox.com/scl/fi/2s90b5hjibhubdq64most/Entre-dos-tierras_spotdown.org.mp3?rlkey=erct47s1r7w3ojswih5c2lqow&st=h4af5an8&dl=1",
        "https://www.dropbox.com/scl/fi/9xu55ctq6epundoitoj65/Feel-Good-Inc._spotdown.org.mp3?rlkey=13wsp97yd0by93ndr0pqy7miw&st=1bfnyudv&dl=1",
        "https://www.dropbox.com/scl/fi/pmqorrdaeeueo6x74c0xa/Friday-I-m-In-Love_spotdown.org.mp3?rlkey=fuel3git2be4vvnr021ty9fle&st=mam5hels&dl=1",
        "https://www.dropbox.com/scl/fi/d1ejrzdcaifipd1mdhoum/Gallo-rojo-gallo-negro-Los-dos-gallos_spotdown.org.mp3?rlkey=wnilmwqf6dkaxq5b6qjatfo6f&st=s00v3vog&dl=1",
        "https://www.dropbox.com/scl/fi/qbwczyaaf4lveq6ink8qb/Golfa_spotdown.org.mp3?rlkey=29f16tniao2087yec35068776&st=gv7k050g&dl=1",

        "https://www.dropbox.com/scl/fi/e56act5hg55iiqm3lta1j/Good-Riddance-Time-of-Your-Life-_spotdown.org.mp3?rlkey=8ddiji6uqm44k7g1lv0j5ofie&st=mlyc7ux1&dl=1",
        "https://www.dropbox.com/scl/fi/s5w9b1typm2ytiuqgf5yw/Have-You-Ever-Seen-The-Rain_spotdown.org.mp3?rlkey=6trad6sldavbkkq12hex3kfz7&st=2rprsgqm&dl=1",
        "https://www.dropbox.com/scl/fi/4dd6v34hx319y4sphxr9e/Heart-of-Gold_spotdown.org.mp3?rlkey=6qopewzrnoxu221z5xfc9qd3n&st=62wqojve&dl=1",
        "https://www.dropbox.com/scl/fi/5q5esg255kuqfi0jsjmge/Historia-triste_spotdown.org.mp3?rlkey=e601182vlr46hjzpfivb7jwov&st=ro5ymm8z&dl=1",
        "https://www.dropbox.com/scl/fi/52euhpa34c1x6a520l9ol/Hotel-California-2013-Remaster_spotdown.org.mp3?rlkey=msum1dfowey79ls0kqfcs1nkk&st=rq0m8q4k&dl=1",

        "https://www.dropbox.com/scl/fi/bnv9qlpjr7mr5pwt7abm0/Indian-Summer_spotdown.org.mp3?rlkey=69d91vbur2wapjtv58rb49zc9&st=5km7ccjf&dl=1",
        "https://www.dropbox.com/scl/fi/yxirm6cm92tgk4vrf8fo4/In-s_spotdown.org.mp3?rlkey=sdhfbj4u25wf3hks3bltheti1&st=hy1fvq1l&dl=1",
        "https://www.dropbox.com/scl/fi/68sv8b0kkda0yiryplwvg/Jesucristo-Garc-a_spotdown.org.mp3?rlkey=2cw9xp23tolbjkkjmk6ay3hlr&st=xijevigo&dl=1",
        "https://www.dropbox.com/scl/fi/2ed62zatw055ytjzfoi6o/Just-My-Imagination_spotdown.org.mp3?rlkey=zgthzsyxct3ushakrknpewo3s&st=1ztgza7e&dl=1",
        "https://www.dropbox.com/scl/fi/dxt8obl6nzl8y56xiunrb/Kalasnjikov_spotdown.org.mp3?rlkey=v45tq0s13s52fn220f1jjrq1e&st=m5wqn9go&dl=1",

        "https://www.dropbox.com/scl/fi/8gww89wmp5n0l3tnpi3gb/Kualkier-D-a_spotdown.org.mp3?rlkey=immkrrgttisugefegp82j6i4x&st=3edxlpew&dl=1",
        "https://www.dropbox.com/scl/fi/6ckxwa2m2cs9uv97qpb4f/La-Isla-Bonita_spotdown.org.mp3?rlkey=6fwztbzitvdpcce2k10nuuwii&st=vmkctakh&dl=1",
        "https://www.dropbox.com/scl/fi/a4c0t0z81c8satwwd87gg/La-vereda-de-la-puerta-de-atr-s_spotdown.org.mp3?rlkey=mybzsbj5g8xh1kkoi47xzl4rj&st=b5joh7xo&dl=1",
        "https://www.dropbox.com/scl/fi/iduuf5dq9l560xb4giwx0/Lambada-Original-Version-1989_spotdown.org.mp3?rlkey=yjzr0sa4q6p5tgmoh6dcngvf0&st=tjtj51br&dl=1",
        "https://www.dropbox.com/scl/fi/qh8953cv1bk0fs7h05hc1/Lithium_spotdown.org.mp3?rlkey=szj336hv4gl0yosi1qedgy3z4&st=o7s3p9tr&dl=1",

        "https://www.dropbox.com/scl/fi/zxdajonfdcq5lvq1civhh/Little-By-Little_spotdown.org.mp3?rlkey=sfwzii3udx3q523qvlexakjpy&st=pc8vhxfg&dl=1",
        "https://www.dropbox.com/scl/fi/hl00jx5wuz9php4po080r/Locura-transitoria_spotdown.org.mp3?rlkey=xv9nwaspwbgc3fdnv9qtbtu0o&st=2bzyxcgk&dl=1",
        "https://www.dropbox.com/scl/fi/llkcqvyv8f5pr63ll7f3m/Lola_spotdown.org.mp3?rlkey=2tsdx3klncyamfykv0xhbmop6&st=8hdbt3qu&dl=1",
        "https://www.dropbox.com/scl/fi/xn2sdu4j0w2j2uowostdx/London-Calling-Remastered_spotdown.org.mp3?rlkey=lhduf9oc8fkpldno2bhyi129v&st=ih12lcdx&dl=1",
        "https://www.dropbox.com/scl/fi/lsophoxwutilq1mr4jqab/Losing-My-Religion_spotdown.org.mp3?rlkey=hhekh1dljfrovsgyd1izy58av&st=c34tfdxp&dl=1",

        "https://www.dropbox.com/scl/fi/3x627ciwpn2sydjc8hdk1/Lounge-Act_spotdown.org.mp3?rlkey=a95dmv8ym8qm55fif3jl5ds51&st=8ztaop15&dl=1",
        "https://www.dropbox.com/scl/fi/pudoxmpaedcywmawfam52/Lupita-En-La-Selva-Y-El-Doctor_spotdown.org.mp3?rlkey=aiwow0hrqdaheren762anot3v&st=7pxqglvx&dl=1",
        "https://www.dropbox.com/scl/fi/qyfop5z1e23g2vbphwmxp/Maldito-duende_spotdown.org.mp3?rlkey=b9s63cjeriud7jk3yaylqjilw&st=dmbgbs2p&dl=1",
        "https://www.dropbox.com/scl/fi/xuypa8g3yiv8w7zlk5iid/Mar-adentro_spotdown.org.mp3?rlkey=vs3z8yn31adqxq84xu74y7kpw&st=utr2uy5x&dl=1",
        "https://www.dropbox.com/scl/fi/t7thwd9exyq4fq65lhdfu/Mi-esp-ritu-imperecedero_spotdown.org.mp3?rlkey=wvgo7n9xa8d1bmh20bwif09xi&st=eo7do2q5&dl=1",

        "https://www.dropbox.com/scl/fi/7np6p5ux5k55amopjqecm/Mierda-de-Ciudad_spotdown.org.mp3?rlkey=2a8c8aln64qtbhhh99nvxrht1&st=uzk7rh46&dl=1",
        "https://www.dropbox.com/scl/fi/3mgp2iarlxq6tatc5enh3/Mrs.-Robinson_spotdown.org.mp3?rlkey=oof2p8wsfbdbxfcru7foys1yk&st=swtlm8ti&dl=1",
        "https://www.dropbox.com/scl/fi/mzorauy7w56ex6k3rofep/Mucha-polic-a-poca-diversi-n_spotdown.org.mp3?rlkey=053uxkl7lfntgzv1xortvx81w&st=3nw5bj5h&dl=1",
        "https://www.dropbox.com/scl/fi/7mw6p3dzqtfscxdeh8366/No-Puedes-Dejar-el-Punk_spotdown.org.mp3?rlkey=5yk3dp5pxsuvocjrlfmg3d27j&st=6munzmyc&dl=1",
        "https://www.dropbox.com/scl/fi/bi4uyph07490z2atw9dgt/No-Somos-Nada_spotdown.org.mp3?rlkey=dwkca8152bygrs0l2zmevq63d&st=f8yqj762&dl=1",

        "https://www.dropbox.com/scl/fi/wae007uj5cjw63dqsdwwx/Numb_spotdown.org.mp3?rlkey=bl0qhfsx54om8wz91zhmt1u74&st=uj29xj5g&dl=1",
        "https://www.dropbox.com/scl/fi/gy1v2cpxu2ropvf8tvvud/Old-Man_spotdown.org.mp3?rlkey=ouzks5ppq01umxpjuakn7xkqx&st=y0gbx2gr&dl=1",
        "https://www.dropbox.com/scl/fi/3yw4odce8gk2fppgz2wb7/Otra-Noche_spotdown.org.mp3?rlkey=ptfh3b2ymq4vijmfxk6e4ebo2&st=ubehrsc6&dl=1",
        "https://www.dropbox.com/scl/fi/hfry0fef70859tfmvksp7/P-aqu-p-all-_spotdown.org.mp3?rlkey=51599mjsucm5jm3ilxubyee60&st=wnolvelb&dl=1",
        "https://www.dropbox.com/scl/fi/k724hiqtbes3u2u7unnsc/Primavera-en-la-Selva_spotdown.org.mp3?rlkey=by1bi9gokii2oqzr2abmsyarz&st=8r2qemsv&dl=1",

        "https://www.dropbox.com/scl/fi/es4l0xd7d2179y8aywpau/Psycho-Killer_spotdown.org.mp3?rlkey=v8agfw537jxyksu3yel7tsvkq&st=sju9w40k&dl=1",
        "https://www.dropbox.com/scl/fi/caujlrth12n8zynxzuavd/Rojitas_spotdown.org.mp3?rlkey=7m1hawyslgki5719djfdp6mlw&st=mkciymkm&dl=1",
        "https://www.dropbox.com/scl/fi/i0lrvoh1mo46jgjcgkblj/Salgo-a-La-Calle_spotdown.org.mp3?rlkey=j8om0z9lwac84dkbahol7ksfo&st=efp11pam&dl=1",
        "https://www.dropbox.com/scl/fi/r2fqjh6agw5uoxt72lx9a/Salir_spotdown.org.mp3?rlkey=ea9jobczdm0qisq04nzrncb4z&st=9mhj4615&dl=1",
        "https://www.dropbox.com/scl/fi/nuqov531xisk01ffajqqj/Sar-perch-ti-amo_spotdown.org.mp3?rlkey=suf9rkhhtrsv0iuwrl35bsbmy&st=6iofxle7&dl=1",

        "https://www.dropbox.com/scl/fi/k979jl4giaeyz19h3webw/She-s-Electric-Remastered_spotdown.org.mp3?rlkey=b87o2akz9j347tr4pb84u5v0u&st=ie91lcmb&dl=1",
        "https://www.dropbox.com/scl/fi/o4j4zehh8rlbqx5xkneld/Somebody-That-I-Used-To-Know_spotdown.org.mp3?rlkey=10twumb9b7g534trlg43hpb0a&st=5ywqs6dp&dl=1",
        "https://www.dropbox.com/scl/fi/eg0itw6cetu1kx48btdmj/Something-In-The-Way_spotdown.org.mp3?rlkey=xz925aubewl8zcsa7yme3rwml&st=bm6px09s&dl=1",
        "https://www.dropbox.com/scl/fi/s9g88tq99oqiupap9pda5/Sonido-Amazonico_spotdown.org.mp3?rlkey=3ob1qon7ccan3ezkqn76fh7ka&st=4n488oap&dl=1",
        "https://www.dropbox.com/scl/fi/k27phq5nrci6iiyfhd3yd/Starman-2012-Remaster_spotdown.org.mp3?rlkey=z4keurxwro9ex8vqpbo7bxgbj&st=lisfopdj&dl=1",

        "https://www.dropbox.com/scl/fi/qvb5pzftso8qzvjrfdyne/Sucede_spotdown.org.mp3?rlkey=d4vhox61s92ut2hbg14vcm82g&st=gqd38pr6&dl=1",
        "https://www.dropbox.com/scl/fi/7nmxjzdpllvnfxvx2mdme/The-Man-Who-Sold-The-World-Live_spotdown.org.mp3?rlkey=opxfjvtbn1qwggre1g7r5f6pb&st=eq0165fx&dl=1",
        "https://www.dropbox.com/scl/fi/bg1sfgamyiqiidhb0riq8/The-Passenger_spotdown.org.mp3?rlkey=u7wdlqjg3dfxluldcgi4x0w9k&st=6ilzqk0q&dl=1",
        "https://www.dropbox.com/scl/fi/7uwleny74shmawkpg75ty/Toxicity_spotdown.org.mp3?rlkey=1gq2lemero75gln9jm5p0ma5i&st=q4u35zwj&dl=1",
        "https://www.dropbox.com/scl/fi/npjtrtoczjio39zl9j62g/Tras-la-barra_spotdown.org.mp3?rlkey=avvwl2hg917en37ubzuj5fkkj&st=yt09kdtu&dl=1",

        "https://www.dropbox.com/scl/fi/1x1nl5srv4q3pefq3wm0r/Twist-And-Shout-Remastered-2009_spotdown.org.mp3?rlkey=5bdk04gbophd5j55wf9088lxl&st=re7zltfn&dl=1",
        "https://www.dropbox.com/scl/fi/esxpiq6lsrf20jccj5soi/Txus_spotdown.org.mp3?rlkey=cw407n4niljspllvdib4dfg5o&st=40h4mx0a&dl=1",
        "https://www.dropbox.com/scl/fi/1gwvngl9piffste7sr9u5/Volar_spotdown.org.mp3?rlkey=0bnj3ugbfnlad5tc1yhrm80j3&st=v60oebtx&dl=1",
        "https://www.dropbox.com/scl/fi/a866609d6ue1gowfesb88/Where-Is-My-Mind__spotdown.org.mp3?rlkey=ki8u0b08ztt92dg0l24mfx6n4&st=8kz4mooy&dl=1",
        "https://www.dropbox.com/scl/fi/wul5ve3zncwsshbqix7cj/Ya-no-quedan-m-s-cojones-Este-maldito-pa-s-Eskorbuto-a-las-elecciones_spotdown.org.mp3?rlkey=iwexkbhigsawexizvlg6ilx2v&st=vo9061nk&dl=1",

        "https://www.dropbox.com/scl/fi/az50ad33qk44w2mt9oke1/Zombie-2025-Remastered_spotdown.org.mp3?rlkey=8jxs7jn1qjapo6omber2yogz0&st=epn94c6j&dl=1",
        
    ],  
    [
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
        "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",

         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",        
                 
         "https://www.dropbox.com/scl/fi/jlpug5wqrnsdo5zuolwoz/ror.jpg?rlkey=gwii0jokieko7zt4wn8kawn8n&st=jfhoijsp&dl=1",    
     
    ]
];


       

       const bobandlollipops = [
    [
       "Are you ever coming home - Little Bob and the Lollipops",
       "I got loaded - Little Bob and the Lollipops",
       "Look Out Mr. Heartache - Little Bob and the Lollipops",
       "My heart´s on fire - Little Bob and the Lollipops",
       "Nobody but you - Little Bob and the Lollipops",
       "So in need - Little Bob and the Lollipops",
       "Stop - Little Bob and the Lollipops",
       "The high road - Little Bob and the Lollipops",
       "The Way It's Got To Be - Little Bob and the Lollipops",
       "With these hands - Little Bob and the Lollipops",
        
       
    ],
    [
        "https://www.dropbox.com/scl/fi/qm7iunct42ccn8kbqpo4j/05-Little-Bob-and-the-Lollipops-Are-You-Ever-Coming-Home.mp3?rlkey=8j35mzi0m92ounblpdfpbbs9s&st=kyr5v9vy&dl=1",
        "https://www.dropbox.com/scl/fi/fj7z0y04boxgfc7oyqhgp/02-Little-Bob-and-the-Lollipops-I-Got-Loaded.mp3?rlkey=ezdw2pycrieaprnlwyjyja8vh&st=ozy5ehv3&dl=1",
        "https://www.dropbox.com/scl/fi/9y0mboifjjsiqeca6jkmi/09-Little-Bob-and-the-Lollipops-Look-Out-Mr.-Heartache.mp3?rlkey=u7j4b9txi3npgwavy5rykb674&st=glv6ty4t&dl=1",
        "https://www.dropbox.com/scl/fi/plp1ct63p6zzw1d4srcw6/04-Little-Bob-and-the-Lollipops-My-Heart-s-On-Fire.mp3?rlkey=drftu6kpkic7xrf56ryy5mbmf&st=1mvw0hrm&dl=1",
        "https://www.dropbox.com/scl/fi/lhu9xaevyiwmrnnk3t6i9/All-The-Things-She-Said_spotdown.org.mp3?rlkey=7chks83dtcxxb7w7bv94w9ywg&st=z11b8wyw&dl=1",
        "https://www.dropbox.com/scl/fi/6r4ye73pynn539rbfipwd/01-Little-Bob-and-the-Lollipops-Nobody-But-You.mp3?rlkey=muug9jgoacwpyto84db1zj9g0&st=jkoalc19&dl=1",

        "https://www.dropbox.com/scl/fi/robk9vmm1dkqxvgkomyfb/06-Little-Bob-and-the-Lollipops-So-In-Need.mp3?rlkey=zltzelczl31nfx24g99pp9djn&st=7htcbx18&dl=1",
        "https://www.dropbox.com/scl/fi/zgktga5gcsi6xepwv2wn6/10-Little-Bob-and-the-Lollipops-Stop.mp3?rlkey=folghkhsix6mqbwu76ygyad5z&st=i0b1r83e&dl=1",
        "https://www.dropbox.com/scl/fi/rf3l1aoonh6s49jeiizeq/08-Little-Bob-and-the-Lollipops-The-High-Road.mp3?rlkey=s66v5cgsef32d00q3qsh9o6gc&st=hznefksu&dl=1",
        "https://www.dropbox.com/scl/fi/xld8zqxebsrz2r7fru5w2/03-Little-Bob-and-the-Lollipops-The-Way-It-s-Got-To-Be.mp3?rlkey=cgthzxf7nq73t178zgzgoxr53&st=vjr5lsv5&dl=1",
        "https://www.dropbox.com/scl/fi/kw8cz3rxg9scokdplt1w8/07-Little-Bob-and-the-Lollipops-With-These-Hands.mp3?rlkey=oa29yso1c1omlg47vlt9w8l6x&st=aw1js7px&dl=1",
    ],  
    [
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",

        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
        "https://www.dropbox.com/scl/fi/2mgolka1eftz7z7c9w0il/littlebobandlollipops.jpg?rlkey=01q9snmf4dqcx0thkx3rcete8&st=487w1dua&dl=1",
     
    ]
];

 const jlhookerwhiskey = [
        [
         "Boom boom - John Lee Hooker",
         "Boogie chillun’ - John Lee Hooker",
         "Dimples - John Lee Hooker",
         "I´m in the mood  - John Lee Hooker",
         "I love you honey  - John Lee Hooker",
         "Whiskey and wimmen  - John Lee Hooker",
         "I need some money  - John Lee Hooker",
         "Grinder man  - John Lee Hooker",

         "I'm going upstairs - John Lee Hooker",
         "Big legs, tight skirt - John Lee Hooker",
         "No more doggin - John Lee Hooker",
         "No shoes - John Lee Hooker",
         "Crawlin´ king snake - John Lee Hooker",
         "Frisco blues - John Lee Hooker",
         "It serves it right - John Lee Hooker",
         "Time is marching - John Lee Hooker",
        
        ],[
          "https://www.dropbox.com/scl/fi/44qt3c21qsx4lhnrtxbza/01-John-Lee-Hooker-Boom-Boom.mp3?rlkey=1ae3b7nlkh3ijrpoi4t2v8wlh&st=ewzm209h&dl=1",
          "https://www.dropbox.com/scl/fi/0ru759c7ghhob1cxebgpb/02-John-Lee-Hooker-Boogie-Chillun.mp3?rlkey=kuf4d7ba4j9br7s9z6k7o2h91&st=ewrfzx7w&dl=1",
          "https://www.dropbox.com/scl/fi/82jmb7iaaxbnlbh3gcm9c/03-John-Lee-Hooker-Dimples.mp3?rlkey=s59llbximc5iptxorecawit5f&st=glnp988w&dl=1",
          "https://www.dropbox.com/scl/fi/5ynwrxeur89u5kk7ebxlr/04-John-Lee-Hooker-I-m-In-The-Mood.mp3?rlkey=yw5swy345v8yaru0www0mgwiq&st=obibxldc&dl=1",
          "https://www.dropbox.com/scl/fi/1e8qbzfuipih7bcq4myrf/05-John-Lee-Hooker-I-Love-You-Honey.mp3?rlkey=i98uq9sp0ypdgd538b9k1qdin&st=5kvva6nl&dl=1",
          "https://www.dropbox.com/scl/fi/aoqvqzioanf5lh23ejcr8/06-John-Lee-Hooker-Whiskey-And-Wimmen.mp3?rlkey=47cy72dq46lbe2ujq70mowpef&st=b6imaa5s&dl=1",
          "https://www.dropbox.com/scl/fi/i8ladlj7avrge7r3zr1e5/07-John-Lee-Hooker-I-Need-Some-Money.mp3?rlkey=cwkvg8qv8v7h1we4vkbw4qzrk&st=igjsepkb&dl=1",
          "https://www.dropbox.com/scl/fi/phdufleye45lnczndaljp/08-John-Lee-Hooker-Grinder-Man.mp3?rlkey=11lycd4enqscow4vtqwp14xlw&st=29f8i12i&dl=1",

          "https://www.dropbox.com/scl/fi/taochd9o3s9i2omq6k2tl/09-John-Lee-Hooker-I-m-Going-Upstairs.mp3?rlkey=p46j4el9gt0gxar1ycdhojtcy&st=biluf11a&dl=1",
          "https://www.dropbox.com/scl/fi/gl733uw348sl74wikarft/10-John-Lee-Hooker-Big-Legs-Tight-Skirt.mp3?rlkey=j4bc42isdutoil8jsrs79dgx0&st=7nc779uk&dl=1",
          "https://www.dropbox.com/scl/fi/wq40gggq3ka7pgjj8y2fi/11-John-Lee-Hooker-No-More-Doggin.mp3?rlkey=yqs0c58kqbsu3tg7f4n1ib3bt&st=xwd93sjt&dl=1",
          "https://www.dropbox.com/scl/fi/lu1633cerh2gt9xa25kui/12-John-Lee-Hooker-No-Shoes.mp3?rlkey=7e3u1uxez6s0fxn421elgudrq&st=vqqlx87i&dl=1",
          "https://www.dropbox.com/scl/fi/hl1h50uznqtptbql0u5l8/13-John-Lee-Hooker-Crawlin-King-Snake.mp3?rlkey=k5h0kaftuicis7rcmikf303nn&st=0ovpm08w&dl=1",
          "https://www.dropbox.com/scl/fi/ic6bh2nxpt0d1ns87yvq9/14-John-Lee-Hooker-Frisco-Blues.mp3?rlkey=tcjtsrm257ybtq507blklh2m4&st=3tuj2pvl&dl=1",
          "https://www.dropbox.com/scl/fi/kqdr0rn1umvi5w6ksq6wc/15-John-Lee-Hooker-It-Serves-Me-Right.mp3?rlkey=z815ov2w8zojkwgxqgk054zno&st=0mru6ofd&dl=1",
          "https://www.dropbox.com/scl/fi/r7mxepqitosuoozi2aep7/16-John-Lee-Hooker-Time-Is-Marching.mp3?rlkey=p3c55wlc8l3n65zzqgiicm481&st=dxstt3ys&dl=1",
          
        ]
      ,[
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",

        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        "https://www.dropbox.com/scl/fi/ciaj1x7hikmpjm4qs3fw2/jlhookerwhiskey.jpg?rlkey=0uqde3o9nfodxurtp8hkprzcw&st=1hz6yx1u&dl=1",
        
       
      ] 
      ];
           

  const chambacu = [
        [
         "Carino lindo - Aurita y su conjunto",
         "Chambacu - Aurita y su conjunto",
         "Eco de tambores - Aurita y su conjunto",
         "El vaquero - Aurita y su conjunto",
         "Festival en Guarare - Aurita y su conjunto",
         "Lamento de sirena - Aurita y su conjunto",
         "Las polleras - Aurita y su conjunto",
         "Me quiebro, me desbarato - Aurita y su conjunto",
         "Me siento desbaratar - Aurita y su conjunto",
         "Mompoxina - Aurita y su conjunto",
         "Puya tropicana - Aurita y su conjunto",
         "Soy la cumbia - Aurita y su conjunto",
        
        ],
        [
          "https://www.dropbox.com/scl/fi/jdnmdxq5sakj7tadhi9nd/carino-lindo.mp3?rlkey=l60q36p8sdhgq7x91peng10h2&st=hk5sl2x9&dl=1",
          "https://www.dropbox.com/scl/fi/mxmryqvjgrwfy3n9hl4zb/chambacu.mp3?rlkey=g1hypjmd8yb4cygxb8vi6iis9&st=ka6dffhd&dl=1",
          "https://www.dropbox.com/scl/fi/ulrbgxz2ov23d0dgywqcg/eco-de-tambores.mp3?rlkey=oz6ldqg1m87ep1nmymz7k85k0&st=2dx3znv2&dl=1",
          "https://www.dropbox.com/scl/fi/22a3j2yie018ow9g5wgxh/el-vaquero.mp3?rlkey=3c90kn5awaa7rmnsw3ty5xhmb&st=f8yh7l3q&dl=1",
          "https://www.dropbox.com/scl/fi/nnf1vhekrncuf0kd30zts/festival-en-guarare.mp3?rlkey=bduqe1q9ihskzringq8fhgvge&st=1iupdnkz&dl=1",
          "https://www.dropbox.com/scl/fi/icpgwlmma0zwxg36kvx9f/lamento-de-sirena.mp3?rlkey=oq93z3jlc2j6f4d5f24wvse9y&st=920tlk0s&dl=1",
          "shttps://www.dropbox.com/scl/fi/tg5wns763gc17kku7csbj/las-polleras.mp3?rlkey=tg41gfk3lbpg9y4do1u9sb447&st=ssjubmol&dl=1",
          "https://www.dropbox.com/scl/fi/35ctg9mkflz4bnf8ygp3d/me-quiebro-me-desbarato.mp3?rlkey=83gj22vpn97rnglhfout8i6k4&st=0sjtxe7o&dl=1",
          "https://www.dropbox.com/scl/fi/wfjlvx86pj6oa9n6bg43x/me-siento-desbaratar.mp3?rlkey=5pt6tm4vnssb5cg5gdred2vzx&st=gnggojbq&dl=1",
          "https://www.dropbox.com/scl/fi/r5r3yd65wphfc5q2eqwbc/mompoxima.mp3?rlkey=n8un012wvvclmlj4typ9eizx3&st=8ho86gze&dl=1",
          "https://www.dropbox.com/scl/fi/rstbejcutb3jes9v101tt/puya-tropicana.mp3?rlkey=pp1ky88lyfm4j1xv6x4q319ev&st=7ki6nu4l&dl=1",
          "https://www.dropbox.com/scl/fi/htb1wqmb8dpx8goynkoi3/soy-la-cumbia.mp3?rlkey=p9nl59bn35se6t3arslb5qd7l&st=nih8d6en&dl=1",
        ],
        [

        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
        "https://www.dropbox.com/scl/fi/guluifksqygo5veyd909l/chambacu.jpg?rlkey=72ujl4kzzbj2q6s77x7e6mlc1&st=xy8t3otm&dl=1",
       
      ] 
      ];

      const worldHour = [

        [

          "Kushimoto Bushi (Cumbia) -  Minyo Crusaders",
          "Hohai Bushi (Afro) -  Minyo Crusaders",
          "Otemoyan (Reggae) -  Minyo Crusaders",
          "Mamurogawa Ondo (Beguine) -  Minyo Crusaders",
          "Yasugi Bushi (Bolero) -  Minyo Crusaders",
          "Akita Nikata Bushi (Ethiopian Groove) -  Minyo Crusaders",
          "Toichin Bushi (Afro·funk) -  Minyo Crusaders",
          "Tanko Bushi (Boogaloo) -  Minyo Crusaders",
          "Aizu Bandaisan (Latin) -  Minyo Crusaders",
          "Sumo Jinku (A capella) -  Minyo Crusaders",

          "A Ritmo de Caramba - Ruca y El Quinde de Barbacoas",
          "África Negra - Ruca y El Quinde de Barbacoas",
          "Alaé Alaá - Ruca y El Quinde de Barbacoas",
          "Atochita - Ruca y El Quinde de Barbacoas",
          "Dale duro al bombo - Ruca y El Quinde de Barbacoas",
          "El Agua Turbia - Ruca y El Quinde de Barbacoas",
          "El Clavito de Pablito - Ruca y El Quinde de Barbacoas",
          "El Iragüilde - Ruca y El Quinde de Barbacoas",
          "Indirita - Ruca y El Quinde de Barbacoas",
          "La Brinca Brinca - Ruca y El Quinde de Barbacoas",
          "La Muluta - Ruca y El Quinde de Barbacoas",
          "Paz Verdadera - Ruca y El Quinde de Barbacoas",
          "Me Piden Currulao - Ruca y El Quinde de Barbacoas",
          "Rumba pa' Gozá - Ruca y El Quinde de Barbacoas",
         
          

          "Un destello diferente - Lucas y Marypaz",
          "Y la mañana nace - Lucas y Marypaz",
          "Estos hilos que yo enhebro - Lucas y Marypaz",
          "Pie que danza - Lucas y Marypaz",
       
        ],
        [
       
           // Mynyo Crusaders - Echoes

        "https://www.dropbox.com/scl/fi/x34ifg0uf1sms2ltf9pew/01-minyo-crusaders-Kushimoto-Bushi-Cumbia.mp3?rlkey=zykei7eydsf99wttem0p0u8p7&st=dkmamsx0&dl=1",
        "https://www.dropbox.com/scl/fi/8ftm1h024zbmeoz12uchy/02-minyo-crusaders-Hohai-Bushi-Afro.mp3?rlkey=njbsefxogely3ozvydblryoe0&st=nywwfpzz&dl=1",
        "https://www.dropbox.com/scl/fi/r7imi25cnubqpea8poiej/03-minyo-crusaders-Otemoyan-Reggae.mp3?rlkey=vq9t4ey22i83l0bngui6mfqps&st=sg7caxc6&dl=1",
        "https://www.dropbox.com/scl/fi/euxegnf9c205s8odsk1nk/04-minyo-crusaders-Mamurogawa-Ondo-Beguine.mp3?rlkey=mjtrv0haanlr8klkwwp9wjkaj&st=62z1zc1f&dl=1",
        "https://www.dropbox.com/scl/fi/y4hpueqeiexinra1bzxkt/05-minyo-crusaders-Yasugi-Bushi-Bolero.mp3?rlkey=vhzynmb63ttblb75b9fmjt5ir&st=cb1ewin0&dl=1",
        "https://www.dropbox.com/scl/fi/ni199b4smsbux6zpirc0p/06-minyo-crusaders-Akita-Nikata-Bushi-Ethiopian-Groove.mp3?rlkey=ndt5go0fcszeg6ykeuyy4zcln&st=oa8o7iay&dl=1",
        "https://www.dropbox.com/scl/fi/5cx6bwi6ld46rlb5ifs0s/07-minyo-crusaders-Toichin-Bushi-Afro-funk.mp3?rlkey=su4xt4hkqvqmr6i0g8qejqpk1&st=41lqqfxp&dl=1",
        "https://www.dropbox.com/scl/fi/sn7no1zaldr7dqb6ujgj8/08-minyo-crusaders-Tanko-Bushi-Boogaloo.mp3?rlkey=wss4m7rfcgbcer3waygayloir&st=pla0xekl&dl=1",
        "https://www.dropbox.com/scl/fi/0bz07tpz0qzvcwv95bbqm/09-minyo-crusaders-Aizu-Bandaisan-Latin.mp3?rlkey=gxdsn6r26hx483h6l9kuuut04&st=nqpo2wf5&dl=1",
        "https://www.dropbox.com/scl/fi/p8i9ox6ymmgnm97zopon1/10-minyo-crusaders-Sumo-Jinku-A-capella.mp3?rlkey=7fwzeakoqdjg0wexgdoep6ej2&st=velrsm4i&dl=1",

        "https://www.dropbox.com/scl/fi/jpapasmf58rgkl093k902/BandCampDownloader.app-A-ritmo-de-caramba-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=3763cgitpb2ka9hb2puvy7aaq&st=0edvnqv2&dl=1",
        "https://www.dropbox.com/scl/fi/v10i9bv6fp9flakafclnt/BandCampDownloader.app-Africa-negra-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=6ktxjt9uq3e5wgil7pq6upo72&st=0439ivcj&dl=1",
        "https://www.dropbox.com/scl/fi/vju0u18s4daqquxx01c3m/BandCampDownloader.app-Ala-ala-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=m9sj0jdu7twc8v0mm3t5299kv&st=8iwhjqn9&dl=1",
        "https://www.dropbox.com/scl/fi/jsb6sq2p29il6nlc0xx20/BandCampDownloader.app-Atochita-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=00qc7xxu9bgmprjh269mwpjc1&st=xw5cmgjk&dl=1",
        "https://www.dropbox.com/scl/fi/mpcam0b6tma6njkah2fhi/BandCampDownloader.app-Dale-duro-al-bombo-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=0gmjhv9fbgsqloc53glwa0zat&st=vc7wm7x5&dl=1",
        "https://www.dropbox.com/scl/fi/hispj7cizthzah8zu3asj/BandCampDownloader.app-El-agua-turbia-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=06qirderoajoluia3qtw7yqgg&st=d0054pk4&dl=1",
        "https://www.dropbox.com/scl/fi/hayqpwhui9wwxrhb82pr6/BandCampDownloader.app-El-clavito-de-Pablito-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=wzs5kznlv2kb286jvor7ji4gk&st=4i8k3iw0&dl=1",
        "https://www.dropbox.com/scl/fi/4g1z5njyfv6xr0gcflnfw/BandCampDownloader.app-El-irag-ilde-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=jq8rmwrd55y8egneo55jizpyt&st=q5xebubf&dl=1",
        "https://www.dropbox.com/scl/fi/9i1s7au1hss5n5twarcce/BandCampDownloader.app-Indirita-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=abyhnebctxhj5zbwt6jmvvnmq&st=9fj2us2i&dl=1",
        "https://www.dropbox.com/scl/fi/ze713y0oi59osdefo2ub7/BandCampDownloader.app-La-brinca-brinca-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=qvif3nf76p2kaajsyjzk6plhb&st=520z9d7x&dl=1",
        "https://www.dropbox.com/scl/fi/apkp4a7n3x6rw2a2rrebe/BandCampDownloader.app-La-muluta-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=dysrtsel0t9449wvstp21bn3a&st=4ezi1xz3&dl=1",
        "https://www.dropbox.com/scl/fi/am7uvdi3fgh84c2nf33wi/BandCampDownloader.app-La-paz-verdadera-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=znek5yjff0g2qjsmkr9cm9aos&st=y7lzts2l&dl=1",
        "https://www.dropbox.com/scl/fi/fkh9lftmslfxozedlac1z/BandCampDownloader.app-Me-piden-currulao-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=xufaiomsux861xjlkx0gws79f&st=59rp1sr4&dl=1",
        "https://www.dropbox.com/scl/fi/7gsww907bshb9jgrg2sw3/BandCampDownloader.app-Rumba-pa_-goz-Ruca-_-El-Quinde-de-Barbacoas.mp3?rlkey=mmz65awbh0ag3spkv11irylqn&st=3bqijfsb&dl=1",

      "https://www.dropbox.com/scl/fi/65mu38q1226w2clxju3gz/01-Lucas-y-Marypaz-Un-destello-diferente.mp3?rlkey=c4yyxm2pwghj8kaz63kvwe4z9&st=avx2ig38&dl=1",
      "https://www.dropbox.com/scl/fi/1wej21qskf4hv3w1gzcfr/02-Lucas-y-Marypaz-Y-la-ma-ana-nace.mp3?rlkey=hz5klrl744bee2k4i9c3kj6jz&st=v8rgjnbs&dl=1",
      "https://www.dropbox.com/scl/fi/sxjjodqowxaychdpb57cj/03-Lucas-y-Marypaz-Estos-hilos-que-yo-enhebro.mp3?rlkey=n6d9m72f3gzjnuxn6oje8paa4&st=n9auq7ai&dl=1",
      "https://www.dropbox.com/scl/fi/7l4m8p2vifiksiyfo8r05/04-Lucas-y-Marypaz-Pie-que-danza.mp3?rlkey=s0s5q2555d8kw5ywys0hfay1n&st=ejaepxo9&dl=1",
          
          
        ],
        [
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",
          "https://www.dropbox.com/scl/fi/qz92f9a113dbmmy46w0mq/echoesjapanmynyocrusaders.jpg?rlkey=zvwfoacwittbdj01gybtf1fkd&st=g5nqg6bu&dl=1",

          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",
          "https://www.dropbox.com/scl/fi/ja6tqz5249fm9hjcsq2fk/rucayelquindedebarbacoas.jpg?rlkey=5esmljg1jdsacs2zclpuxfvwh&st=6qp0qov6&dl=1",

          "https://www.dropbox.com/scl/fi/yde9yrs7sr6t120j8e4z5/tawamuyu.jpg?rlkey=aw6zz6h25w0phng1h46zewc8o&st=i8j7ywfm&dl=1",
          "https://www.dropbox.com/scl/fi/yde9yrs7sr6t120j8e4z5/tawamuyu.jpg?rlkey=aw6zz6h25w0phng1h46zewc8o&st=i8j7ywfm&dl=1",
          "https://www.dropbox.com/scl/fi/yde9yrs7sr6t120j8e4z5/tawamuyu.jpg?rlkey=aw6zz6h25w0phng1h46zewc8o&st=i8j7ywfm&dl=1",
          "https://www.dropbox.com/scl/fi/yde9yrs7sr6t120j8e4z5/tawamuyu.jpg?rlkey=aw6zz6h25w0phng1h46zewc8o&st=i8j7ywfm&dl=1",

        ]
      ];

      const dancingDevilsDjibuti= [
        [
         "Alto's Interlude - Groupe RTD",
         "Asma Omar - Buuraha U Dheer",
         "Asma Omar - Raga Kaan Ka'Eegtow",
         "Danse Tradiotionnelle - Wiil Wille",
        "Guessod Abdo Hamargod - Kuusha Caarey",
        "Guessod Abdo Hamargod- liso Daymo",
        "Hasan Omar Housein - Uurkan Kaadonaya",
        "Hassan Omar Housein - Halkaasad Dhigi Magtiisa",
        "Hassan Omar Housein - Raani",
        "Hassan Omar Housein - Suuban",
        ],[
       
    "https://www.dropbox.com/scl/fi/tw2guz48g56pq005bgsmn/Alto-s-Interlude.mp3?rlkey=so55ar5yht51m5mw8vqycuhoq&st=ya9ymbnd&dl=1",
    "https://www.dropbox.com/scl/fi/zlqfdxwsqk6gess55z0yg/Asma-Omar-Buuraha-U-Dheer.mp3?rlkey=hcrv3j94vv6qz5a2rgi4hw1pz&st=ie9cacke&dl=1",
    "https://www.dropbox.com/scl/fi/hotgdrx33wen6sr8gcikb/Asma-Omar-Raga-Kaan-Ka-Eegtow.mp3?rlkey=oudpbfb1pbz1vbtngfxwlwhk9&st=oqyvu408&dl=1",
    "https://www.dropbox.com/scl/fi/58h1vs6vedqjksr2sb7xa/Danse-Tradiotionnelle-Wiil-Wille.mp3?rlkey=x94w485lsugbztkmef7fpdgco&st=8zrp6g6u&dl=1",
    "https://www.dropbox.com/scl/fi/mbgc29ixx5av273rj0jhy/Guessod-Abdo-Hamargod-Kuusha-Caarey.mp3?rlkey=kqesch7k9dxt3bma0warn43ey&st=xd5s6t6o&dl=1",
    "https://www.dropbox.com/scl/fi/9mdqt8g24rzg8c0fixvky/Guessod-Abdo-Hamargod-liso-Daymo.mp3?rlkey=z03oev378u5j9fz44mjpysyx6&st=vlcd6jpm&dl=1",
    "https://www.dropbox.com/scl/fi/6csp7in8lgcl3nwx6yhrw/Hasan-Omar-Housein-Uurkan-Kaadonaya.mp3?rlkey=90rlvcq2e8fqj38sjosn6i4tv&st=o71jb965&dl=1",
    "https://www.dropbox.com/scl/fi/u0e57gh11z178pie75k82/Hassan-Omar-Housein-Halkaasad-Dhigi-Magtiisa.mp3?rlkey=ovgdsqru1nu0n1o63veisfqta&st=fpiceafp&dl=1",
    "https://www.dropbox.com/scl/fi/2twyg0si5emqc0v0ldvu9/Hassan-Omar-Housein-Raani.mp3?rlkey=chqfyo3tvshqhojk9qo5yc2kh&st=dbs403tq&dl=1",
    "https://www.dropbox.com/scl/fi/3bdqmy3ev4mptwys18mjc/Hassan-Omar-Housein-Suuban.mp3?rlkey=p94zjgw386rlc3bwj3ek0pjfr&st=0o06fah1&dl=1",
         
      ] 
      ,[
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",

        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
        "https://www.dropbox.com/scl/fi/udt1hej9tzkkemik2h446/dancingdevils.jpeg?rlkey=bnmf0rbaqlivhjgz4wqr9ys5x&st=tfwn0uya&dl=1",
       
        
      ] 
      ];

      const jambuAmazonia = [
        [
            "Lundun da yaya - Grupo da pesada",
            "Võa Andorinha - Grupo da pesada",
            "Janjão - Meu Barquinho",
            "Magalhães e Sua Guitarra - Xangô",
            "Messias Holanda - Carimbó Da Pimenta",

            "Messias Holanda - O Galo Canta, O Macaco Assovia",
            "Mestre Cupijó e Seu Ritmo - Despedida",
            "O Conjunto De Orlando Pereira - Carimbó Para Yemanjá",
            "O Conjunto De Orlando Pereira - Maruda",
            "Os Muiraquitãns - A Misturada",

            "Os Quentes de Terra Alta - Praia Do Algodoal",
            "Pinduca - Coco Da Bahia",
            "Pinduca - Pai Xangô",
            "Pinduca - Vamos Farrear",
            "Verequete e O Conjunto Uirapurú - Da Garrafa uma pinga",

            "Verequete e O Conjunto Uirapurú - Mambo Assanhado",
            "Vieira e Seu Conjunto - Lambada Da Baleia",
            "Vieira e Seu Conjunto - Melô Do Bode",
        ],
        [
            "https://www.dropbox.com/scl/fi/r3fls0st0zfisz7tq40go/grupo-da-pesada-lundun-da-yaya.mp3?rlkey=wckki35odhqmhjykl8f8x62mw&st=4ppvw5qm&dl=1",
            "https://www.dropbox.com/scl/fi/7kmvcmruuthl2v6ahopaq/grupo-da-pesada-v-a-andorinha.mp3?rlkey=ws5ev7itx0k5z90ts13zbvq0h&st=jyju7ai4&dl=1",
            "https://www.dropbox.com/scl/fi/wrc3pf6cu5a2fclncg8f3/janj-o-meu-barquinho.mp3?rlkey=lg4rqrdl4jksa3fla1fa6v3tl&st=6gle55on&dl=1",
            "https://www.dropbox.com/scl/fi/oove275aap133u01lrfej/magalh-es-e-sua-guitarra-xang.mp3?rlkey=7e14xd8bzt7768x67f1y72t4k&st=kx2bp3ev&dl=1",
            "https://www.dropbox.com/scl/fi/rwzu8ts33zkzmbdagmxpi/messias-holanda-carimb-da-pimenta.mp3?rlkey=6hxi4s1w68nedxovmg8nzkxxm&st=b3n2yso5&dl=1",

            "https://www.dropbox.com/scl/fi/94reg0bnpt3kj6vyierug/messias-holanda-o-galo-canta-o-macaco-assovia.mp3?rlkey=ugoyeza2yl10x8e2991zs6v7b&st=9368m8x9&dl=1",
            "https://www.dropbox.com/scl/fi/sj9xbv3zinb8qaf7cvcwf/mestre-cupij-e-seu-ritmo-despedida.mp3?rlkey=tuj8tjbf003zv674tist5z236&st=1mn08bjb&dl=1",
            "https://www.dropbox.com/scl/fi/jj6ofd35m4ww0u6ttmnr0/o-conjunto-de-orlando-pereira-carimb-para-ye.mp3?rlkey=uvk9smprjeymredk2t3raw1zm&st=xc93ngk9&dl=1",
            "https://www.dropbox.com/scl/fi/k46gk6pym2wbkzabn2dnw/o-conjunto-de-orlando-pereira-maruda.mp3?rlkey=3v6vy5tf11fm1433va5s4xvh6&st=ckgi913e&dl=1",
            "https://www.dropbox.com/scl/fi/u4uwmw0qodb1db6kygold/os-muiraquit-ns-a-misturada.mp3?rlkey=edw6qst2a7qlaabrnat58hkha&st=ga0bl3ze&dl=1",

            "https://www.dropbox.com/scl/fi/xntlcd75b2ea5ddxnxj9a/os-quentes-de-terra-alta-praia-do-algodoal.mp3?rlkey=ox1u983tttismyof6no4xr9wx&st=0fw7n85l&dl=1",
            "https://www.dropbox.com/scl/fi/4s2pd30xvuuypbtay84dx/pinduca-coco-da-bahia.mp3?rlkey=px0bzu4u3ww078etap1b2mrjd&st=7bqu3iy3&dl=1",
            "https://www.dropbox.com/scl/fi/qgtb5srar55jk9m3nbu5p/pinduca-pai-xang.mp3?rlkey=avyf5nthwd2iu72vtgdv93v5k&st=nsexu2ob&dl=1",
            "https://www.dropbox.com/scl/fi/ehz20nj3axloyg6svkp55/pinduca-vamos-farrear.mp3?rlkey=sm2x2kzoh0d6iol4swlagz45c&st=ezzf7ken&dl=1",
            "https://www.dropbox.com/scl/fi/a3zx2ucfpd9pfk9zsm835/verequete-e-o-conjunto-uirapur-da-garrafa-um.mp3?rlkey=ju8rcs5r9bi3tlopc4d864kmw&st=y94s4ppp&dl=1",

            "https://www.dropbox.com/scl/fi/pet800rqwoolshxpbappr/verequete-e-o-conjunto-uirapur-mambo-assanha.mp3?rlkey=hbhx270ss384l7ppk4anmii67&st=4e7ix3sl&dl=1",
            "https://www.dropbox.com/scl/fi/6x7x14cum2torv5eozfwl/vieira-e-seu-conjunto-lambada-da-baleia.mp3?rlkey=ctayiucqy2975lyhcwuxzzgws&st=pw60gmed&dl=1",
            "https://www.dropbox.com/scl/fi/bqfds7a66d763vql4mrbw/vieira-e-seu-conjunto-mel-do-bode.mp3?rlkey=yv6g3oycnylwboaveabr70jt8&st=1381c076&dl=1",
        ],
        [
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",

            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",

            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",

            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            "https://www.dropbox.com/scl/fi/e1768f7h8t0577gnu7t7l/jambuAmazonia.jpg?rlkey=ylw5wjcamhalr3soafz2sjiwh&st=mv4rpyo4&dl=1",
            
            
        ],
];

//Disco7

const maratonico = [
    [
        
        "Cangrejeando en el apocalipsis - La Sonora Mazurén",
        "Cumbia de mochila - La Sonora Mazurén",
        "Cumbia Indigena - La Sonora Mazurén",
        "El 4 y el 5 - La Sonora Mazurén",
        "El zambito rumbero - La Sonora Mazurén",
        "Intro - La Sonora Mazurén",
        "Tiro al blanco - La Sonora Mazurén",
        "Todos juntos - La Sonora Mazurén",
        "Vida Mía Corazón - La Sonora Mazurén",
    ],
    [
        
        "https://www.dropbox.com/scl/fi/e3w2iyxaiqfxl2mxzqkxt/03-La-Sonora-Mazur-n-La-Sonora-Mazur-n-Cangrejeando-en-el-apocal-psis.mp3?rlkey=fudq2r3b2vy7ya4ljqw8b6qnu&st=mv21mkjv&dl=1",
        "https://www.dropbox.com/scl/fi/gk6fa6rji16a1hmy4pfas/07-La-Sonora-Mazur-n-Cumbia-de-Mochila.mp3?rlkey=34k6i3c52e36h961bpox94cky&st=cm5x5l9r&dl=1",
        "https://www.dropbox.com/scl/fi/loz0tp0t2xih1v9edezal/09-La-Sonora-Mazur-n-La-Sonora-Mazur-n-Cumbia-Ind-gena.mp3?rlkey=zz2utlb3py34ngltasxqqdnvb&st=y46u9g2y&dl=1",
        "https://www.dropbox.com/scl/fi/lluo900v8db727m9qwdt4/05-La-Sonora-Mazur-n-El-4-y-5.mp3?rlkey=9nujo8185zvsqe5ms0jblpsch&st=bzhcgtuc&dl=1",
        "https://www.dropbox.com/scl/fi/wckma6hli3p11kt2jwcrx/04-La-Sonora-Mazur-n-La-Sonora-Mazur-n-Zambito-rumbero.mp3?rlkey=uvl9ct3hy9zy6169sqmb73x94&st=8getjom7&dl=1",
        "https://www.dropbox.com/scl/fi/12xu3i58a5ktrfsnwxsp2/01-La-Sonora-Mazur-n-Intro.mp3?rlkey=wqsps0meesl1htq3qy81k9o53&st=w8i2w4vj&dl=1",
        "https://www.dropbox.com/scl/fi/ohyuxq20qyt7lnchifs60/02-La-Sonora-Mazur-n-Tiro-al-blanco.mp3?rlkey=ynwajzka8wu75zi4sgy6doljp&st=7t3fjr4o&dl=1",
        "https://www.dropbox.com/scl/fi/tby5zocqvmi33m9f87ku4/08-La-Sonora-Mazur-n-Todos-Juntos.mp3?rlkey=ir10nki5v1z5479b7r6psqvbx&st=1iihwzid&dl=1",
        "https://www.dropbox.com/scl/fi/ivu7ekveazjemcq24i6op/06-La-Sonora-Mazur-n-La-Sonora-Mazur-n-Vida-m-a-coraz-n.mp3?rlkey=cvgyfcowesqvbxrrvojh11a32&st=eteqtv0a&dl=1",
    ],
    [
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
        "https://www.dropbox.com/scl/fi/z7ccsmtch8r4wnvx4suvz/maratonicosandungonvol1.jpg?rlkey=qxak84a9lt4cb65iw6jbe0kog&st=30gwf0yj&dl=1",
    ],
]

// Disco 8

const lovarititirobin = [
        [
         "Jarna - Titi Robin",
         "Kicsi Kicsi Kém - Titi Robin",
         "L'aube Impatiente - Titi Robin",
         "La petite mer - Titi Robin",
         "Lovari - Titi Robin",
         "Ma Gavali Rumba - Titi Robin",
         "Mehdi - Titi Robin",
         "Memed Ve Seyrane - Titi Robin",
         "Sandhya - Titi Robin",
         
         
        
        ],
        [
          "https://www.dropbox.com/scl/fi/xbmxijqe2nuybbjx5hqkw/08-Titi-Robin-Jarna.mp3?rlkey=3e4miwwl6du6qxdkztcazr427&st=6d8fmp9m&dl=1",
          "https://www.dropbox.com/scl/fi/m3d7y6w7mnzclhjqemxya/04-Titi-Robin-Kicsi-Kicsi-K-m-Nu-No.-1.mp3?rlkey=8xa8vyfkig2pmkrlki54c6gk2&st=dhmou0cb&dl=1",
          "https://www.dropbox.com/scl/fi/oodu04e9jgrxyq85gf02j/01-Titi-Robin-L-aube-Impatiente.mp3?rlkey=3k5su3r1i8of1ypkpkmv9n4rg&st=gk0mwlkf&dl=1",
          "https://www.dropbox.com/scl/fi/s8i02uhozshhk8nvbyt38/05-Titi-Robin-La-Petite-Mer.mp3?rlkey=2vb4ygf8n3vxeplq8sw0n9r3z&st=95gyltnr&dl=1",
          "https://www.dropbox.com/scl/fi/d46r9s3toqw5510z5g4zt/03-Titi-Robin-Lovari.mp3?rlkey=tx8ltj5lahfnofkcn9arund88&st=gijb45mg&dl=1",
          "https://www.dropbox.com/scl/fi/8mhf97tt36012oactlk7d/06-Titi-Robin-Ma-Gavali-Rumba.mp3?rlkey=kco1k1th9puyhh0et4xk6v21p&st=r95szvd6&dl=1",
          "https://www.dropbox.com/scl/fi/q77yf8c41clwves7vb4c5/02-Titi-Robin-Mehdi.mp3?rlkey=5b4oxg8qn4ezx9me77slylgzd&st=qr8qmc14&dl=1",
          "https://www.dropbox.com/scl/fi/tktvbr9ul6822wz5kg7k5/07-Titi-Robin-Memed-Ve-Seyrane.mp3?rlkey=sc0jvnnprv1eo4oxv6t8yrys5&st=0gab8gf3&dl=1",
          "https://www.dropbox.com/scl/fi/nqo11zb3ij8vo9if68fpt/09-Titi-Robin-Sandhya.mp3?rlkey=e7brtzi89kj03ox6j6afwknim&st=8zeinyk8&dl=1",
          
        ],
        [

        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
        "https://www.dropbox.com/scl/fi/ijj81yu5uupib16y6zpqf/lovarititirobin.jpg?rlkey=45l1gtawf9oh2i71mbww6llcw&st=t7ut07cd&dl=1",
    
      ] 
      ];


//Disco 9

      const cumbiadejuventud = [
    [
        "A volar moscas - Los Golden Boys",
        "Cumbia de juventud - Los Golden Boys",
        "Cumbia y beso - Los Golden Boys",
        "El año viejo - Los Golden Boys",
        "El buena vida - Los Golden Boys",
        "El elevao - Los Golden Boys",
        "La cumbia de la marihuana - Los Golden Boys",
        "La luna y la playa - Los Golden Boys",
        "Las colombianas - Los Golden Boys",
        "Si me quieres - Los Golden Boys",
        "Sonrieme - Los Golden Boys",
        "Vengan a baila - Los Golden Boys",
        
       
    ],
    [
        "https://www.dropbox.com/scl/fi/06vov200tkh1f20eh6w0x/a-volar-moscas.mp3?rlkey=81e9xbu1icadlhp8wi8ed4kes&st=rut2ej2y&dl=1",
        "https://www.dropbox.com/scl/fi/ai5ah1ys7vd7fk7wtvox3/cumbia-de-juventud.mp3?rlkey=8p3vsk98mwm80g791se0cwfof&st=4qmficoe&dl=1",
        "https://www.dropbox.com/scl/fi/jd1djrh8744rwrzesi62i/cumbia-y-beso.mp3?rlkey=6wlzi734rs2cr2129fph9u5xu&st=oaqo8qq5&dl=1",
        "https://www.dropbox.com/scl/fi/tclrfnrrq1vt7u82ckt50/el-a-o-viejo.mp3?rlkey=nlrx05vcyk61s4y7b6z06quya&st=zwcg1q7e&dl=1",
        "https://www.dropbox.com/scl/fi/qz74hn44uclclq5jsb2dt/el-buena-vida.mp3?rlkey=7toc74vn25deefvk5ehh5c9q6&st=o042gyn7&dl=1",
        "https://www.dropbox.com/scl/fi/2o8nte8hlzyun6hf941bu/el-elevao.mp3?rlkey=cd19i9ho9pkpkw7lnibg8lcon&st=69109tru&dl=1",
        "https://www.dropbox.com/scl/fi/thass3zhnhfawuwlydli2/la-cumbia-de-la-mariguana.mp3?rlkey=2xbc7pv2uf8y8y30prpkk7bzs&st=ug35odnp&dl=1",
        "https://www.dropbox.com/scl/fi/r9b50wzcem535aiddcc2h/la-luna-y-la-playa.mp3?rlkey=jwu2wq089vktxqpx9wov0y6ni&st=3bqzbf0q&dl=1",
        "https://www.dropbox.com/scl/fi/8bu5hhbez298xmie9fz1h/los-colombianas.mp3?rlkey=dgjnrso7d39ropsgolu95pxe4&st=297mf4js&dl=1",
        "https://www.dropbox.com/scl/fi/78rzfx2tv319g9qkctjfx/si-me-quieres.mp3?rlkey=2tntsm97mh5xfkjeo659mw7y7&st=l4u36vm5&dl=1",
        "https://www.dropbox.com/scl/fi/dru28l1jb8vudsze7m1vj/sonrieme.mp3?rlkey=rfehdxr5inmllgcefw7j1ezo3&st=z36dan8t&dl=1",
        "https://www.dropbox.com/scl/fi/yzemuoy4gqoyc6ser1xh7/vengan-a-baila.mp3?rlkey=bzsrj5v6bk2t7jtujz74j34qf&st=855jmf0h&dl=1",
    ],  
    [
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",

      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",

      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
      "https://www.dropbox.com/scl/fi/folurffff3i3vtyhh0oas/cumbiadejuventud.jpg?rlkey=9j4sj51o6mqw0fquvhmcgrpj1&st=o26fijaf&dl=1",
    ]
];

 const buskingProblems = [
        [
         "Haircut - Lady Banana",
        "Watermelon - Lady Banana",
        "Pepe - Lady Banana",
        "Tally Ho - Lady Banana",
        ],[
          "https://www.dropbox.com/scl/fi/w6q4nx5smbwsr4mmiks7w/01-LADY-BANANA-Haircut.mp3?rlkey=q7wpyh6ylx9hlqeanko4678ez&st=x613bq0s&dl=1",
          "https://www.dropbox.com/scl/fi/oyr6znhdb133bnromv9kc/02-LADY-BANANA-Watermelon.mp3?rlkey=wv3pfnygc4qjzyqahir04zcfo&st=nr0yrrq9&dl=1",
          "https://www.dropbox.com/scl/fi/2h9ik4qv2nu8goxjz3eeg/03-LADY-BANANA-Pepe.mp3?rlkey=fdl7oks1b0uqi1ge8x9aos55e&st=jra4fwhh&dl=1",
          "https://www.dropbox.com/scl/fi/bjbioo1f12vu1wqm4qf83/04-LADY-BANANA-Tally-Ho.mp3?rlkey=d0w03rk7xiw8id8fkbi12p2o0&st=rjm4u90v&dl=1",
      ] 
      ,[
        "https://www.dropbox.com/scl/fi/6nqptw5jdv2mznf62kieu/buskingProblems.jpg?rlkey=w9ul0wn2fk8xujjptlq654343&st=5bel1027&dl=1",
        "https://www.dropbox.com/scl/fi/6nqptw5jdv2mznf62kieu/buskingProblems.jpg?rlkey=w9ul0wn2fk8xujjptlq654343&st=5bel1027&dl=1",
        "https://www.dropbox.com/scl/fi/6nqptw5jdv2mznf62kieu/buskingProblems.jpg?rlkey=w9ul0wn2fk8xujjptlq654343&st=5bel1027&dl=1",
        "https://www.dropbox.com/scl/fi/6nqptw5jdv2mznf62kieu/buskingProblems.jpg?rlkey=w9ul0wn2fk8xujjptlq654343&st=5bel1027&dl=1",
      ] 
      ];

      const vivenWhau = [
    [
        "Bli blu bla - Wau y los Arrrghs!!!",
        "Copa, raya, paliza - Wau y los Arrrghs!!!",
        "Delincuente - Wau y los Arrrghs!!!",
        "Dicen - Wau y los Arrrghs!!!",
        "Help me find myself - Wau y los Arrrghs!!!",
        "It´s great - Wau y los Arrrghs!!!",
        "La cueva - Wau y los Arrrghs!!!",
        "No mientas más - Wau y los Arrrghs!!!",
        "Piedras - Wau y los Arrrghs!!!",
        "Viva Link Wray - Wau y los Arrrghs!!!",
        "¿Dónde están? - Wau y los Arrrghs!!!",
    ],
    [
        "https://www.dropbox.com/scl/fi/xvulmtimh4j0zrw4h4dth/02-Wau-y-los-Arrrghs-Bli-Blu-Bla.mp3?rlkey=m6o7cswxtrljcjwyjuncizwb8&st=vhpw28kf&dl=1",
        "https://www.dropbox.com/scl/fi/qit3rcdudlb76ftiss5th/07-Wau-y-los-Arrrghs-Copa-Raya-Paliza.mp3?rlkey=q7zw28jaw55j5qi1m044bz2kf&st=e2lo62ut&dl=1",
        "https://www.dropbox.com/scl/fi/nxg18vyu0zphrsfmxxprj/01-Wau-y-los-Arrrghs-Delincuente.mp3?rlkey=9pc4dolp3vtrnv3zw54nqa13y&st=y4j0ed0x&dl=1",
        "https://www.dropbox.com/scl/fi/k002ifwqd836e43ekv8xp/08-Wau-y-los-Arrrghs-Dicen.mp3?rlkey=g2ut3x3drcuk0l9in3p2zss6u&st=crb6q3yc&dl=1",
        "https://www.dropbox.com/scl/fi/vuhi2lpjgf9h0m0o024ys/10-Wau-y-los-Arrrghs-Help-Me-Find-Myself.mp3?rlkey=30c5pnciw11r144wigfu93m0x&st=9q0omgje&dl=1",
        "https://www.dropbox.com/scl/fi/sn0ey6279wqnj0rqyk5hv/04-Wau-y-los-Arrrghs-It-s-Great.mp3?rlkey=5vupiu5j10atni9bnpmb9d0aj&st=29f22jft&dl=1",
        "https://www.dropbox.com/scl/fi/dc9g7ebnjkzqfily1ff7w/05-Wau-y-los-Arrrghs-La-Cueva.mp3?rlkey=ah2oe2iorsdqg08ogia68s1m3&st=oyrh953b&dl=1",
        "https://www.dropbox.com/scl/fi/brosbdkevtt4o7lnp6ij2/06-Wau-y-los-Arrrghs-No-Mientas-Mas.mp3?rlkey=1w5fefzt0tqq8xy6b90m9hw1w&st=vktdpfpu&dl=1",
        "https://www.dropbox.com/scl/fi/bhbdpmzq1usmcmp06a6qp/09-Wau-y-los-Arrrghs-Piedras.mp3?rlkey=m5yv5q4hmu1c5kf6wpw21w87g&st=tuxz3edm&dl=1",
        "https://www.dropbox.com/scl/fi/8mn8rxrfstvdpltvtrvj0/11-Wau-y-los-Arrrghs-Viva-Link-Wray.mp3?rlkey=hmvooxzyhba11tkp0f703lc28&st=li5azarx&dl=1",
        "https://www.dropbox.com/scl/fi/jh0u074vs1m49cwhacew5/03-Wau-y-los-Arrrghs-Donde-Estan_.mp3?rlkey=tn4mksnhl3jx1lzi80jhoew2f&st=2e23wees&dl=1"

    ],
    [
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
        "https://www.dropbox.com/scl/fi/3669ua6wlnon79w2wzbro/vivenwuah.jpg?rlkey=ykj1ax5tc6u1sc4ot6rvlg80g&st=gjrr3gbz&dl=1",
    ],
]

const theratsdesperatered = [
        [
            "B sides - The Rats",
            "Broken wire telephone - The Rats",
            "Burnside - The Rats",
            "Can´t stand back - The Rats",

            "Come on today - The Rats",
            "Deterioration - The Rats",
            "I want you - The Rats",
            "Its a still you - The Rats",

            "Just a man - The Rats",
            "Leave me alone - The Rats",
            "My tragedy behind - The Rats",
            "Never coming home - The Rats",

            "Never say no - The Rats",
            "Stay - The Rats",
            "Tremelo - The Rats",
            "Working class - The Rats",
        ],
        [
            "https://www.dropbox.com/scl/fi/w3c6yv6jqzdypwmckzsrx/15-The-Rats-B-Sides.mp3?rlkey=xb0il1lf0m5ccxsaeowg9yk4b&st=9l3p6cl5&dl=1",
            "https://www.dropbox.com/scl/fi/fvl0ofo6a8tqwcy4aoa49/01-The-Rats-Broken-Wire-Telephone.mp3?rlkey=gkstcolyy6n3ktv8eqpkg362p&st=8fofnuk0&dl=1",
            "https://www.dropbox.com/scl/fi/fwoe2jw41swpkbuv78g5m/08-The-Rats-Burnside.mp3?rlkey=dqe60ltousszg29qzjx6o8yca&st=km883p1k&dl=1",
            "https://www.dropbox.com/scl/fi/q0jbbidafrln83u82w90h/02-The-Rats-Can-t-Stand-Back.mp3?rlkey=85n2v5sk1zl0n4796qry7schk&st=o39fw8lw&dl=1",

            "https://www.dropbox.com/scl/fi/1a56xqp4k4fq50hgp73ln/09-The-Rats-Come-On-Toody.mp3?rlkey=50jg45xrgrft9lqcnefwbc4ti&st=ww1hueou&dl=1",
            "https://www.dropbox.com/scl/fi/zzt2h6uub7gkgggg02z5r/05-The-Rats-Deterioration.mp3?rlkey=ubbn7yfh32irbm9w60425241w&st=nu0b6zl9&dl=1",
            "https://www.dropbox.com/scl/fi/03k37xkei3fmgf15gp9p2/13-The-Rats-I-Want-You.mp3?rlkey=0jipdtlssawfnymao9n8tynh4&st=vuc8oudp&dl=1",
            "https://www.dropbox.com/scl/fi/i0ancp31ni17x956wr0i1/03-The-Rats-It-s-Still-You.mp3?rlkey=t8jehofuv4vat4jg1pta4gxmv&st=t4ksow7n&dl=1",

            "https://www.dropbox.com/scl/fi/2q38ejjh9zv9kn8cgwkas/14-The-Rats-Just-A-Man.mp3?rlkey=moz2rogp1vrcr73rqr4uo5swc&st=ga85lnl2&dl=1",
            "https://www.dropbox.com/scl/fi/hzwhkwn37hddt9jeaauge/04-The-Rats-Leave-Me-Alone.mp3?rlkey=8bbelgmfvcl9oaxug67po7h0p&st=wfto5dbv&dl=1",
            "https://www.dropbox.com/scl/fi/jeh3uvqgl0h1372g4bw3d/11-The-Rats-My-Tragedy-Behind.mp3?rlkey=1wgve2qdit9akbeh3kwmmjo2x&st=7np1n7yr&dl=1",
            "https://www.dropbox.com/scl/fi/pg3bejb6n0cgo6fsu2ehu/16-The-Rats-Never-Coming-Home.mp3?rlkey=fc8ah4t5os29jk80ocmi4fwz4&st=mqtzebkr&dl=1",

            "https://www.dropbox.com/scl/fi/xynb8pb1k6xi4hmx3nu3b/06-The-Rats-Never-Say-No.mp3?rlkey=9dyru9kvoe9qx8u7qw3pa2wu6&st=h54r46uw&dl=1",
            "https://www.dropbox.com/scl/fi/dn2sg1irdp2nu4gs273q0/12-The-Rats-Stay.mp3?rlkey=rscbp8cwa86pf5et2q943b1mn&st=j78rruvy&dl=1",
            "https://www.dropbox.com/scl/fi/bvg45ftdxmgrm37xybs4v/10-The-Rats-Tremelo.mp3?rlkey=aad5gthkcye4zr0h09vfqpegr&st=yynp7acx&dl=1",
            "https://www.dropbox.com/scl/fi/m4q8e973w4vfqmr8oabl9/07-The-Rats-Working-Class.mp3?rlkey=9s8objp244o7tm1xzfijz445t&st=wsvrkngn&dl=1",
        ],
        [
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",

             "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",

            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",

            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
            "https://www.dropbox.com/scl/fi/szn1kmq61uds0g2rmnihq/inadesperateredtherats.jpg?rlkey=ibsp1diiqpuaztxw95p471raf&st=amcufp7x&dl=1",
        ],
];




   

 
      //Punk - Huggy Waggy dropbox

      
      
      

      

      
      
      

       
      

       

       

      

      
      

      

      

      






      

      


      