import * as THREE from "three"
import { OrbitControls } from "jsm/controls/OrbitControls.js";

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

function sphereGeneration(){
const geometry = new THREE.SphereGeometry( 15, 32, 16 );
const material = new THREE.MeshBasicMaterial( { color: 0x001122,
  flatShading:true
 } );
const sphere = new THREE.Mesh( geometry, material );
scene.add( sphere );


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
  //scene.remove(mesh);
  //sphereGeneration()
  BluesFunction();
  musicOn=true;
  todalaMusica=true;
  musicBego=false;
  musicRene=false;
  
 }

 function functionStar(){  
  BegoFunction();
  musicOn=true;
  todalaMusica=false;
  musicBego=true;
  musicRene=false;
  
 
 }

 function functionFight(){  
  scene.remove(mesh);
  numeroCaras++;
  geometryGeneration()
  ReneFunction();
  musicOn=true;
  todalaMusica=false;
  musicBego=false;
  musicRene=true;
  
 
 }
 

 function BluesFunction(){
  
          randomScript = Math.floor(Math.random()*73);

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
          if(randomScript==62){arrayTitle = lhdsummerisover};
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

 const osees = [
        [
            "Off course - Osees",
            "Hecate´s reflection is a trick - Osees",
            "The trick - Osees",
            "The brute on his knees - Osees",
        ],
        [
            "https://www.dropbox.com/scl/fi/1dahqa3rqt0sbrzvtwa5o/01-Osees-OFF-COURSE.mp3?rlkey=kqfip9ica1f07qtwogc1pqr9q&st=ou3yhbah&dl=1",
            "https://www.dropbox.com/scl/fi/mh3gobowbfv5oh8u2s7gg/02-Osees-HECATE-S-REFLECTION-IS-A-TRICK.mp3?rlkey=m60oqx85ypgud3ipsa4dq4ced&st=t6gg1qsd&dl=1",
            "https://www.dropbox.com/scl/fi/7krsxtu4769n58q09pu39/03-Osees-THE-TRICK.mp3?rlkey=k0z3sqw9sja2f8pw3h15tx0p2&st=nm667qlj&dl=1",
            "https://www.dropbox.com/scl/fi/l1vul8ai5q9omy9axaqqc/05-Osees-THE-BRUTE-ON-HIS-KNEES.mp3?rlkey=ux9l3r1letwttz1x2kabxrmho&st=3mbsucu9&dl=1",
        ],
        [

            "https://www.dropbox.com/scl/fi/ys3wnbu9k9gorw9f4v1s9/osees.jpg?rlkey=ijg71kpc3ckrzyfg23cchst0x&st=pb18jmua&dl=1",
            "https://www.dropbox.com/scl/fi/ys3wnbu9k9gorw9f4v1s9/osees.jpg?rlkey=ijg71kpc3ckrzyfg23cchst0x&st=pb18jmua&dl=1",
            "https://www.dropbox.com/scl/fi/ys3wnbu9k9gorw9f4v1s9/osees.jpg?rlkey=ijg71kpc3ckrzyfg23cchst0x&st=pb18jmua&dl=1",
            "https://www.dropbox.com/scl/fi/ys3wnbu9k9gorw9f4v1s9/osees.jpg?rlkey=ijg71kpc3ckrzyfg23cchst0x&st=pb18jmua&dl=1",
      
       
      ] 
      ];

 const punkHourExp = [
        [
          

          "Nigeria - Ataque de Caspa",
          "Lalala - Ataque de Caspa",
          "La pesca - Ataque de Caspa",
          "Cronica China - Ataque de Caspa",
          "La Militar - Ataque de Caspa",
          "Viaje a Egipto - Ataque de Caspa",

            "Odio - Puñal",
            "Reniego del Punk - Puñal",  
            "Cicatrices - Puñal",  
            "Jodido Personaje - Puñal", 
            "Amor - Puñal",
            "Carrera Criminal - Puñal",
            "Nadie te Puede Calmar  - Puñal",
            "Yo no he estado ahí  - Puñal",
            "Nada me Motiva - Puñal",
            "Jipis - Puñal", 

            "Antimilitar - Disolvente",
            "Manipulación genética - Disolvente",
            "Sufre y abstente - Disolvente",
            "Asquerosa policia - Disolvente",
            "Desamortización - Disolvente",
            "Volver a empezar - Disolvente",
            "Ama tus grilletes - Disolvente",
            "Funeral sostenible - Disolvente",
            "Constitucion española - Disolvente",
            "Jóvenes enfermos - Disolvente",
            "Dismaniacxs - Disolvente",
            "Cual será tu destino - Disolvente",
            "Desesperanza - Disolvente",
            "Ser de izquierdas - Disolvente",
            "Censuran - Disolvente",

            "Frontera Francesa - Larsen",
            "Vomitas Sangre - Larsen",
            "Lucha Contra El Techno - Larsen",
            "Nacido de la Pota de un Punk - Larsen",

            "El Juez - Chicharrica",
            "Encerrado - Chicharrica",
            "Quiero Romper - Chicharrica",
            "Defiance - Chicharrica",
            "Es Una Mierda - Chicharrica",
            "Colegas - Chicharrica",
            "El Odio - Chicharrica",
            "Escupiendo - Chicharrica",
            "ETT´s - Chicharrica",
            "Nada Quereis Saber - Chicharrica",
            "La Jaula - Chicharrica",
            "Amanece - Chicharrica",
            "La Calle - Chicharrica",

            "Kärnvapen Attack - Mob 47",  
            "Rustning Är Ett Brott - Mob 47", 
            "Res Dig Mot Överheten - Mob 47",    
            "Vi Rustar Dom Dör - Mob 47",
            "Det Är Upp Till Oss - Mob 47",
            "Dom Ljuger - Mob 47",
            "Ingen Framtid - Mob 47",
            "Animal Liberation - Mob 47",
            "Polisstat - Mob 47",
          ]
            ,
          [
         

            "https://www.dropbox.com/scl/fi/2rs8smqcfw39t40hl08l0/01-Ataque-de-Caspa-Nigeria.mp3?rlkey=edrww7t3r57dxd2129kzfad45&st=jt8pag9s&dl=1",
            "https://www.dropbox.com/scl/fi/e846bvfgrmt7wzhhq03tj/02-Ataque-de-Caspa-Lalala.mp3?rlkey=qfghebovjomctnjp1165uu9dw&st=qedh3mue&dl=1",
            "https://www.dropbox.com/scl/fi/jr2mva91270xlxqjjh1y2/03-Ataque-de-Caspa-La-Pesca.mp3?rlkey=7z70c6rcgyqcprw7v8xt4jhu5&st=0q6eva3x&dl=1",
            "https://www.dropbox.com/scl/fi/0hirzej5o479l9tbi1psg/04-Ataque-de-Caspa-Cr-nica-China.mp3?rlkey=tdavb6y10f09cjxaenoscsxyf&st=6absrxeo&dl=1",
            "https://www.dropbox.com/scl/fi/y8gfhu1s0b5vi7im93e3p/05-Ataque-de-Caspa-La-Militar.mp3?rlkey=kq5dkxz866do56bpml3m3zwek&st=n17du5lo&dl=1",
            "https://www.dropbox.com/scl/fi/3bvhdfkurtqw7bfm0sqda/06-Ataque-de-Caspa-Viaje-a-Egipto.mp3?rlkey=egkczwy7z4mn9zj85s5vqiy2w&st=xu5g30d7&dl=1",

            "https://www.dropbox.com/scl/fi/hfpuiq3zb7w79t5vlp6jl/01-Pu-al-Odio.mp3?rlkey=gec8yk0zfz98pzwas60ygpie8&st=9fes9xvk&dl=1",
            "https://www.dropbox.com/scl/fi/vt2cgzubcv45cuirq2zaf/02-Pu-al-Reniego-Del-Punk.mp3?rlkey=5u8ovnmfk2pq2stho06l9kw48&st=owhtzig5&dl=1",
            "https://www.dropbox.com/scl/fi/l28mlh6wuzya6h1sgxpwg/03-Pu-al-Cicatrices.mp3?rlkey=l4erj9hch00r4xr9agghzkzoo&st=1hh41z9g&dl=1",
            "https://www.dropbox.com/scl/fi/24xobee3hlwfaxw5ywmke/04-Pu-al-Jodido-Personaje.mp3?rlkey=3t7v9a6ik8w17s4tkgkfo8wul&st=z92n0a79&dl=1",
            "https://www.dropbox.com/scl/fi/lcbta3dpr7vs0wllv642z/05-Pu-al-Amor.mp3?rlkey=ayhokdnwnwjc5xzazc7a3batu&st=usae0p4z&dl=1",
            "https://www.dropbox.com/scl/fi/q7ikivs2acslxv19z6qjl/06-Pu-al-Carrera-Criminal.mp3?rlkey=96b3dw9pnq0a22a37v4ddop2v&st=2ye0du3x&dl=1",
            "https://www.dropbox.com/scl/fi/a344kzx30nu07w9m7sbxd/07-Pu-al-Nadie-Te-Puede-Calmar.mp3?rlkey=zubmwzl02wa2dsx9lm5w4m0ig&st=gik7yirc&dl=1",
            "https://www.dropbox.com/scl/fi/6o2qm06b529seqgrevytd/08-Pu-al-Yo-No-Estaba-Ah.mp3?rlkey=yrxubm3a16rkp531bxij2nfif&st=dv3wzb6w&dl=1",
            "https://www.dropbox.com/scl/fi/o2gd64i87tircw72jvtlz/09-Pu-al-Nada-Me-Motiva.mp3?rlkey=uyhejde5x025gkf47vnr6o7rx&st=om60v48k&dl=1",
            "https://www.dropbox.com/scl/fi/vfcn9d1aru5cbdumb5lsd/10-Pu-al-Jipis.mp3?rlkey=cyxldptw62dju2gpw9jdpwkbr&st=h4ntpdot&dl=1",

            "https://www.dropbox.com/scl/fi/f4wrbdsurtg5bydxyoeyh/01-Disolvente-1.Antimilitar.mp3?rlkey=52dv3a6t3tu4qo54a71uooazr&st=1z5pg619&dl=1",
            "https://www.dropbox.com/scl/fi/tdvdyxqtwg3ra8m40gb03/02-Disolvente-2.Manipulaci-n-gen-tica.mp3?rlkey=dj5wc330ik305gz371edxm10m&st=xl5enp5e&dl=1",
            "https://www.dropbox.com/scl/fi/sgft0mjfhciv10xilofr9/03-Disolvente-3.Sufre-y-abstente.mp3?rlkey=fhsbmqb1hbtca6g1hwi6ms3gn&st=th5xwv6a&dl=1",
            "https://www.dropbox.com/scl/fi/3681de699vtzwd2k9hltc/04-Disolvente-4.Asquerosa-policia.mp3?rlkey=rophpblm9qpeq5zr5sq1tfnss&st=tnsajwn8&dl=1",
            "https://www.dropbox.com/scl/fi/eiaeilmjhx0zxbww13amb/06-Disolvente-6.Desamortizaci-n.mp3?rlkey=0to0nv7jbsorxsgt88omvrize&st=hz2c0u91&dl=1",
            "https://www.dropbox.com/scl/fi/eiaeilmjhx0zxbww13amb/06-Disolvente-6.Desamortizaci-n.mp3?rlkey=0to0nv7jbsorxsgt88omvrize&st=40vrwl0i&dl=1",
            "https://www.dropbox.com/scl/fi/sm0j1i75xgpz0z8cxcz8n/07-Disolvente-7.Ama-tus-grilletes.mp3?rlkey=75h8mmfk13pke1hlfbyf7oqxj&st=axyso5b7&dl=1",
            "https://www.dropbox.com/scl/fi/789styqa5wrg5uyrdgzvj/08-Disolvente-8.Funeral-sostenible.mp3?rlkey=bs3uy7672qejqg5slzhxoq5ct&st=8i9b86l0&dl=1",
            "https://www.dropbox.com/scl/fi/fr9giph43bfo6uwzpsx1k/09-Disolvente-9.Constituci-n-espa-ola.mp3?rlkey=bbdzx9wbwx0sz67m941ioga2v&st=2hm6m3fy&dl=1",
            "https://www.dropbox.com/scl/fi/43gn4b0fb988x6rig9mu9/10-Disolvente-10.J-venes-enfermos.mp3?rlkey=x0tusxtgpoy75vcof8mpso4ha&st=z91jud08&dl=1",
            "https://www.dropbox.com/scl/fi/hm6c33rslgobapvxp0qkm/11-Disolvente-11.Dismaniac-s.mp3?rlkey=96yyhik7kuhcahixmfi0p9exj&st=edmxvjxl&dl=1",
            "https://www.dropbox.com/scl/fi/ac1cet4ti8g5tpy52rq9p/12-Disolvente-12.Cual-ser-tu-destino.mp3?rlkey=7iafx3dpty99qvzb5wdagi9uf&st=ftplzmb0&dl=1",
            "https://www.dropbox.com/scl/fi/bcrrhaabajo9qf8m254n3/13-Disolvente-13.Desesperanza.mp3?rlkey=xkquu4jbshinfehiwt17t45fu&st=rw44dtdw&dl=1",
            "https://www.dropbox.com/scl/fi/2797teq06cwguo0n1823d/14-Disolvente-14.Ser-de-izquierdas.mp3?rlkey=wulw6fonyozwy5mwepyniddaf&st=pov1egww&dl=1",
            "https://www.dropbox.com/scl/fi/oy5dwyvhs4xu9bx04fm3w/15-Disolvente-15.Censuran.mp3?rlkey=3bujkclp8ziu2lmhp8i1x55k3&st=0c9xo9ln&dl=1",
            

            "https://www.dropbox.com/scl/fi/hucsm5fpatnfuz1i25mbt/01-Larsen-Frontera-Francesa.mp3?rlkey=1lsyxmmz70vdnn54jv10pivda&st=xoqwxph3&dl=1",
            "https://www.dropbox.com/scl/fi/q36p4vlupzel6mwz1wh9e/02-Larsen-Vomitas-Sangre.mp3?rlkey=svffawbfir210q7fucihvy9qu&st=36gbrvuw&dl=1",
            "https://www.dropbox.com/scl/fi/jx6cm53gbeh16n09lv87r/03-Larsen-Nacido-De-La-Pota-De-Un-Punk.mp3?rlkey=z691kzdpafk65lngbf8xbz5it&st=dpdy90tr&dl=1",
            "https://www.dropbox.com/scl/fi/fw12e5tcb8ygq7xe8m7x2/04-Larsen-Lucha-Contra-El-Techno.mp3?rlkey=hp9grgir9cfjfos1coesh8urw&st=baervzt3&dl=1",

            "https://www.dropbox.com/scl/fi/2p81deo60s0g7i54phtxk/01-El-Juez.mp3?rlkey=midbwg6f4qjcv66qeh81td95t&st=m1dgxktd&dl=1",
            "https://www.dropbox.com/scl/fi/2msuabpvny36fiy619yv6/02-Encerrado.mp3?rlkey=9hsiigtkkdac0jvqctuwzxomn&st=4gfx4hon&dl=1",
            "https://www.dropbox.com/scl/fi/1ro6wp96kvm9jghw6eyln/03-Quiero-romper.mp3?rlkey=l5i18hzlfxl0klgjj3hjx8a2j&st=mwam69nv&dl=1",
            "https://www.dropbox.com/scl/fi/9sy99hnufn729ki1gxn8h/04-Defiance.mp3?rlkey=8wj3uqgd2j51hab8tk9j9poa8&st=os366k54&dl=1",
            "https://www.dropbox.com/scl/fi/okug45rd8jydanmn4q4wh/05-Es-una-mierda.mp3?rlkey=fru97ka9pdbw816jjzhdq7s3k&st=im5zkoqp&dl=1",
            "https://www.dropbox.com/scl/fi/6z585u67nwyw5ehi1y93u/06-Colegas.mp3?rlkey=n59pj34rxypsancaby93ixlxx&st=ort9n8dz&dl=1",
            "https://www.dropbox.com/scl/fi/om3vjrpyetf8x24autku0/07-El-Odio.mp3?rlkey=lvul0hqtp47arq713cge42jts&st=eniqxahw&dl=1",
            "https://www.dropbox.com/scl/fi/81i20xxcgezkquwl3eixe/08-Escupiendo.mp3?rlkey=y0w7dwcfpxcytcb7khx21a1e6&st=onasppxw&dl=1",
            "https://www.dropbox.com/scl/fi/ze8v8u108a2ie7hqfui9t/09-ETT-s.mp3?rlkey=wtboqifu3gpcy5qa74u9ibq9w&st=8ykqe5yt&dl=1",
            "https://www.dropbox.com/scl/fi/xhlzp80shw97q8xbxgo9s/10-Nada-quereis-saber.mp3?rlkey=6k11xhsngfp03jnsp8gdih1c9&st=v2wcdiy4&dl=1",
            "https://www.dropbox.com/scl/fi/06rqqfgjmmqufdztfatgd/11-La-jaula.mp3?rlkey=gnlr2zdj6xukx3ksjwwm8xo5x&st=a618y3jl&dl=1",
            "https://www.dropbox.com/scl/fi/8pqzjksr05jg9d492si4k/12-Amanece.mp3?rlkey=cnvo9a7m54c09uy3cbgjwunbu&st=cpu6ic2v&dl=1",
            "https://www.dropbox.com/scl/fi/nu4nle1fut4vdjnu3ilgq/13-La-calle.mp3?rlkey=epomzqum15u956swf19j8j711&st=cqjxic66&dl=1",

            "https://www.dropbox.com/scl/fi/g93i3o2yok1v15olrb7hb/01-Insane-Society-records-K-rnvapen-Attack.mp3?rlkey=6tyrt1isgj3lwhnhs4vil6pjd&st=ih1a3htc&dl=1",
            "https://www.dropbox.com/scl/fi/3vwxck6v3lpistv4dw2mh/02-Insane-Society-records-Rustning-r-Ett-Brott.mp3?rlkey=sd40243cvzxn6p9o0y1avc3kg&st=nn43g894&dl=1",
            "https://www.dropbox.com/scl/fi/x74qz8ir7o85s3z0zfr7i/03-Insane-Society-records-Res-Dig-Mot-verheten.mp3?rlkey=nb8hrib79u5k73h8r39vov648&st=volbmdu3&dl=1",
            "https://www.dropbox.com/scl/fi/i1ddrljj4r2od3lbjl6jp/04-Insane-Society-records-Vi-Rustar-Dom-D-r.mp3?rlkey=e6xycju9wqjto7dpg0c8ra75i&st=ldajsoa6&dl=1",
            "https://www.dropbox.com/scl/fi/7q17y6o8785hg6donhje0/05-Insane-Society-records-Det-r-Upp-Till-Oss.mp3?rlkey=qrk0msie2ye9kk9pkdh0ny5oq&st=86gv0jiv&dl=1",
            "https://www.dropbox.com/scl/fi/tho84jpqq68hyguh6p1f1/06-Insane-Society-records-Dom-Ljuger.mp3?rlkey=vd373i00t8x5ocu6d171aazt8&st=4wv8spik&dl=1",
            "https://www.dropbox.com/scl/fi/oy66ouf0ttzrw2hqp5rpz/07-Insane-Society-records-Ingen-Framtid.mp3?rlkey=avmcn6ya4wfkqrgdjfcz0065j&st=noagx7bi&dl=1",
            "https://www.dropbox.com/scl/fi/x4d87g7ucoa7wa9girh1d/08-Insane-Society-records-Animal-Liberation.mp3?rlkey=uufvqkk9dyzbm1xz5cj6st8im&st=kb6as23o&dl=1",
            "https://www.dropbox.com/scl/fi/7ob8sa63iybzm22m5013t/09-Insane-Society-records-Polisstat.mp3?rlkey=jb8lfiv1y80r6aq95odpvxcoj&st=61af5qg1&dl=1",

          


            ],
         [
        

          "https://www.dropbox.com/scl/fi/b6ceoxwm4htv53yx6p83l/ataquedecaspasupongamos.jpg?rlkey=m73so3psoj6byhbd4qqsc5es7&st=o5tac33v&dl=1",
          "https://www.dropbox.com/scl/fi/b6ceoxwm4htv53yx6p83l/ataquedecaspasupongamos.jpg?rlkey=m73so3psoj6byhbd4qqsc5es7&st=o5tac33v&dl=1",
          "https://www.dropbox.com/scl/fi/b6ceoxwm4htv53yx6p83l/ataquedecaspasupongamos.jpg?rlkey=m73so3psoj6byhbd4qqsc5es7&st=o5tac33v&dl=1",
          "https://www.dropbox.com/scl/fi/b6ceoxwm4htv53yx6p83l/ataquedecaspasupongamos.jpg?rlkey=m73so3psoj6byhbd4qqsc5es7&st=o5tac33v&dl=1",
          "https://www.dropbox.com/scl/fi/b6ceoxwm4htv53yx6p83l/ataquedecaspasupongamos.jpg?rlkey=m73so3psoj6byhbd4qqsc5es7&st=o5tac33v&dl=1",
          "https://www.dropbox.com/scl/fi/b6ceoxwm4htv53yx6p83l/ataquedecaspasupongamos.jpg?rlkey=m73so3psoj6byhbd4qqsc5es7&st=o5tac33v&dl=1",

          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",
          "https://www.dropbox.com/scl/fi/8tsk14x87607l4nzfpmgv/buscandolamuertepu-al.jpg?rlkey=82vcluntn03hetzb0ma61s7pn&st=z7y724s3&dl=1",

          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          "https://www.dropbox.com/scl/fi/lng8bgbgblwmd6jxw2cqg/dis.jpg?rlkey=y7t944kp0i435rldiqts6ossu&st=lqy0blkj&dl=1",
          

          "https://www.dropbox.com/scl/fi/2wjfi4nylqvrtcy4atsff/larsenno.jpg?rlkey=gh9kx2g0fekhtk8qnlb1sm8a5&st=ka47lwxa&dl=1",
          "https://www.dropbox.com/scl/fi/2wjfi4nylqvrtcy4atsff/larsenno.jpg?rlkey=gh9kx2g0fekhtk8qnlb1sm8a5&st=ka47lwxa&dl=1",
          "https://www.dropbox.com/scl/fi/2wjfi4nylqvrtcy4atsff/larsenno.jpg?rlkey=gh9kx2g0fekhtk8qnlb1sm8a5&st=ka47lwxa&dl=1",
          "https://www.dropbox.com/scl/fi/2wjfi4nylqvrtcy4atsff/larsenno.jpg?rlkey=gh9kx2g0fekhtk8qnlb1sm8a5&st=ka47lwxa&dl=1",

          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",
          "https://www.dropbox.com/scl/fi/dtkhd38i1k5mqlqaovab2/chicharricaquiero.jpg?rlkey=5yc56v71et2mgkxl09sm7dtcp&st=uo1byu0w&dl=1",

          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",
          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",
          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",
          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",
          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",
          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",
          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",
          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",
          "https://www.dropbox.com/scl/fi/ffgm4bnxds2tweqbq2ucj/mob47karnvapenattack.jpg?rlkey=xz9xw1jfbvhdxkw48rx2a6b2w&st=b6500uuz&dl=1",

        
        ],
      ]


      const CriseCardiaque = [
    [
        "Verglas - Durs Cœurs",
        "Tempête - Durs Cœurs",
         "L'Heure Sonnera - Durs Cœurs",
         "Électricité - Durs Cœurs",
         "L'Épée de Damoclès - Durs Cœurs",
         "Malajusté - Durs Cœurs",
         "Forces de L'Ordre - Durs Cœurs",
         "Calvaire - Durs Cœurs",
       

       
    ],
    [
        "https://www.dropbox.com/scl/fi/z7a37f4pdj1fa6l6jhd2f/01-Durs-C-urs-Verglas.mp3?rlkey=xahxw88ylg7lswsl2httobvp7&st=a01qepk1&dl=1",
        "https://www.dropbox.com/scl/fi/jp9fwekcmjvxmc7my82v2/02-Durs-C-urs-Temp-te.mp3?rlkey=l3hfrqndbpeiwfszoq7xxb4vg&st=wgm4jnc3&dl=1",
        "https://www.dropbox.com/scl/fi/2wetqhnlvpvgc1o5r504n/03-Durs-C-urs-L-Heure-Sonnera.mp3?rlkey=43z4qci84i3hvm7zcqtmyv946&st=foxfdpwy&dl=1",
        "https://www.dropbox.com/scl/fi/pqfol3meulfsrzaxqszej/04-Durs-C-urs-lectricit.mp3?rlkey=b7fbx9t3h6nz5netai05759ch&st=jdwpucin&dl=1",
        "https://www.dropbox.com/scl/fi/wy783n0p60cg2op9f9vef/05-Durs-C-urs-L-p-e-de-Damocl-s.mp3?rlkey=tys3v52gqbl0375xs1qn5i5hy&st=asmj7eux&dl=1",
        "https://www.dropbox.com/scl/fi/f3fmpy4oazmbb3worg4fs/06-Durs-C-urs-Malajust.mp3?rlkey=67hooonfktldjb5p562yh121d&st=xupyqct3&dl=1",
        "https://www.dropbox.com/scl/fi/yjyjuhi8wc4pry7kh4j79/07-Durs-C-urs-Forces-de-L-Ordre.mp3?rlkey=bw560mu75hzw6mnbh77ful9wj&st=k96u4sgi&dl=1",
        "https://www.dropbox.com/scl/fi/ofh0j88rfda744bh4mfhg/08-Durs-C-urs-Calvaire.mp3?rlkey=te2eig02nnrzxba1ejlzhff82&st=niqfzfvz&dl=1",
        

    
    ],
    [
        "https://www.dropbox.com/scl/fi/e9fqz65lv82vkmxxygrcs/criseCardiaque.jpg?rlkey=vu6wlu7vpnik4ngn2dmycrbmu&st=xte3desu&dl=1",
        "https://www.dropbox.com/scl/fi/e9fqz65lv82vkmxxygrcs/criseCardiaque.jpg?rlkey=vu6wlu7vpnik4ngn2dmycrbmu&st=xte3desu&dl=1",
        "https://www.dropbox.com/scl/fi/e9fqz65lv82vkmxxygrcs/criseCardiaque.jpg?rlkey=vu6wlu7vpnik4ngn2dmycrbmu&st=xte3desu&dl=1",
        "https://www.dropbox.com/scl/fi/e9fqz65lv82vkmxxygrcs/criseCardiaque.jpg?rlkey=vu6wlu7vpnik4ngn2dmycrbmu&st=xte3desu&dl=1",
        "https://www.dropbox.com/scl/fi/e9fqz65lv82vkmxxygrcs/criseCardiaque.jpg?rlkey=vu6wlu7vpnik4ngn2dmycrbmu&st=xte3desu&dl=1",
        "https://www.dropbox.com/scl/fi/e9fqz65lv82vkmxxygrcs/criseCardiaque.jpg?rlkey=vu6wlu7vpnik4ngn2dmycrbmu&st=xte3desu&dl=1",
        "https://www.dropbox.com/scl/fi/e9fqz65lv82vkmxxygrcs/criseCardiaque.jpg?rlkey=vu6wlu7vpnik4ngn2dmycrbmu&st=xte3desu&dl=1",
        "https://www.dropbox.com/scl/fi/e9fqz65lv82vkmxxygrcs/criseCardiaque.jpg?rlkey=vu6wlu7vpnik4ngn2dmycrbmu&st=xte3desu&dl=1",
    ]
    ];

      const zorrasAsignaturas = [
        [
        "8 de agosto de 1969 - Zorras Adolescentes",
        "Autopista hacia el cielo - Zorras Adolescentes",
        "El flechazo - Zorras Adolescentes",
        "Fosa comun - Zorras Adolescentes",
        "G.G. Allin - Zorras Adolescentes",
        "Killer man (Gasoline Cover) - Zorras Adolescentes",
        "La habitacion - Zorras Adolescentes",
        "Lluvia de locura - Zorras Adolescentes",
        "Maxwell Smart - Zorras Adolescentes",
        "Mundo mutante - Zorras Adolescentes",

        "Putos Viejos - Zorras Adolescentes",
        "Putridos cuerpos - Zorras Adolescentes",
        "Relación Radioactiva - Zorras Adolescentes",
        "Sade love - Zorras Adolescentes",
        "Todo por amor - Zorras Adolescentes",
        "Un dia de furia - Zorras Adolescentes",
        ],[
          "https://www.dropbox.com/scl/fi/worz2c2xmjjwiqrxb06aq/01-Bazofia-Records.-ZORRAS-ADOLESCENTES-8-de-agosto-de-1969..mp3?rlkey=igee17qqud5cvylw8o30dg7l3&st=ovpmy3rn&dl=1",
          "https://www.dropbox.com/scl/fi/p183dgkbb5gdqv7qkvxbo/14-Bazofia-Records.-ZORRAS-ADOLESCENTES-Autopista-hacia-el-cielo..mp3?rlkey=xskrn8bxtofbtdwoojwa64jnp&st=dkxny8w4&dl=1",
          "https://www.dropbox.com/scl/fi/xfegna6t3a75odp97npsz/04-Bazofia-Records.-ZORRAS-ADOLESCENTES-El-flechazo..mp3?rlkey=oocbc7ajek7v5zzdy300wfhni&st=wmnycw17&dl=1",
          "https://www.dropbox.com/scl/fi/q94l01brojsmxotglsbu0/15-Bazofia-Records.-ZORRAS-ADOLESCENTES-Fosa-com-n..mp3?rlkey=1vym9tj703skxqbd69spqg9qp&st=u85ucn0j&dl=1",
          "https://www.dropbox.com/scl/fi/oijuq0w0qwvarcnq71io6/06-Bazofia-Records.-ZORRAS-ADOLESCENTES-G.G-Allin..mp3?rlkey=slqptlnrkriiriq9g2gglk1xe&st=83pt3shv&dl=1",
          "https://www.dropbox.com/scl/fi/5dy1yg8tz1syhl1any6bp/09-Bazofia-Records.-ZORRAS-ADOLESCENTES-Killer-man.-Gasoline-cover-..mp3?rlkey=gxnxvntbu6jlf92ppsp29n378&st=divn5hxk&dl=1",
          "https://www.dropbox.com/scl/fi/w9yrbrcip1x7ob730fv1c/10-Bazofia-Records.-ZORRAS-ADOLESCENTES-La-habitaci-n..mp3?rlkey=e29cizkc9lnudqsr0xa9r8qpe&st=2moss95w&dl=1",
          "https://www.dropbox.com/scl/fi/pxovnt11zs6hsqbgx1ezs/13-Bazofia-Records.-ZORRAS-ADOLESCENTES-Lluvia-de-locura..mp3?rlkey=o39tx2q35cwiljust9zott2mz&st=kb8nf2dj&dl=1",
          "https://www.dropbox.com/scl/fi/y2yls1t0drovcgc1ptj81/16-Bazofia-Records.-ZORRAS-ADOLESCENTES-Maxwell-Smart..mp3?rlkey=euqiiz9s07u1o1mytjayitemx&st=0answ89q&dl=1",
          "https://www.dropbox.com/scl/fi/ebct7sftghfq1xkn5pabg/12-Bazofia-Records.-ZORRAS-ADOLESCENTES-Mundo-mutante..mp3?rlkey=cix2jqkhuf2mrgbh925dgiq0q&st=2s6c15sw&dl=1",

          "https://www.dropbox.com/scl/fi/x9jx09d6y2fto66mpk3wt/08-Bazofia-Records.-ZORRAS-ADOLESCENTES-Putos-viejos..mp3?rlkey=egfevn7jzagr5vu0sls43i7l5&st=hf6f5i8h&dl=1",
          "https://www.dropbox.com/scl/fi/gs7zm3j6kcam0y2ctf4nm/11-Bazofia-Records.-ZORRAS-ADOLESCENTES-Putridos-cuerpos..mp3?rlkey=t5pnfkgymmbqlrmvnqohep3gn&st=r6gf50h4&dl=1",
          "https://www.dropbox.com/scl/fi/cqkiyutin9lbj61ctwlhd/02-Bazofia-Records.-ZORRAS-ADOLESCENTES-Relaci-n-radioactiva..mp3?rlkey=u83yj74ns3o3a998q6b4utojk&st=91bsv80m&dl=1",
          "https://www.dropbox.com/scl/fi/nlu8ruxhofh9854j5tx7p/05-Bazofia-Records.-ZORRAS-ADOLESCENTES-Sade-love..mp3?rlkey=9am1n3n424domshn9gnu6i24b&st=qii5mlcf&dl=1",
          "https://www.dropbox.com/scl/fi/qpg0lizvg8su5gptpoo1a/03-Bazofia-Records.-ZORRAS-ADOLESCENTES-Todo-por-amor..mp3?rlkey=yyh3n1tu7jha8hfuzeyvu8gdm&st=0oaqjrkm&dl=1",
          "https://www.dropbox.com/scl/fi/wv465q7o95wmw3k3bkgvg/07-Bazofia-Records.-ZORRAS-ADOLESCENTES-Un-d-a-de-furia..mp3?rlkey=l85fs3k2oqjgnnyfknha491o4&st=xu564gz8&dl=1",
      ] 
      ,[
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",

        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
        "https://www.dropbox.com/scl/fi/ey46bxs2bx9zmyquyrcb4/zorrasAsignaturas.jpg?rlkey=5bdgj4pj7xvhc6jvqp0hqlpf8&st=uywh4b8a&dl=1",
       
        
      ] 
      ];

const descanseenpazRDP = [
        [
         "Cerebros atomicos - Ratos de porão",
         "Morrer mais uma vez - Ratos de porão",
         "Velhus decréptus - Ratos de porão",
         "No junk - Ratos de porão",
         "Sofrimento real - Ratos de porão",
         "Juventude perdida - Ratos de porão",
         "Paranoia nuclear - Ratos de porão",
         "Descanse em Paz - Ratos de porão",
         "Fora EU - Ratos de porão",
         "Aviso final - Ratos de porão",
         "Zona - Ratos de porão",
         "Periferia - Ratos de porão",
         
        
        ],[
          "https://www.dropbox.com/scl/fi/ba0q51gg0vgrrylkg7x7d/01-Cerebros-Atomicos.mp3?rlkey=yjdh07vgf18c5yxjkp8s29ubj&st=dgjkl85v&dl=1",
          "https://www.dropbox.com/scl/fi/4sk41oi9c6fgvgcnv18rp/02-Morrer-Mais-Uma-Vez.mp3?rlkey=9ktn7jvquiuewbtfwea76nw4w&st=nxh5r456&dl=1",
          "https://www.dropbox.com/scl/fi/lxejgaqsnq8zkhmtidexs/03-Velhos-Decreptus.mp3?rlkey=tfri004w5lndnetspu3kharna&st=z5amq3f4&dl=1",
          "https://www.dropbox.com/scl/fi/6bzp1d4vj32t0owvqbnx0/04-No-Junk.mp3?rlkey=3tuybg2amccfbvpqk3mh3fsu7&st=cg1v1wzp&dl=1",
          "https://www.dropbox.com/scl/fi/7mwpvk38wpul4uap0lhmv/05-Sofrimento-Real.mp3?rlkey=olqcds08sxyttkirh20el7e0c&st=1g1euko2&dl=1",
          "https://www.dropbox.com/scl/fi/gaas7usiokt1o2pcq2i6s/06-Juventude-Perdida.mp3?rlkey=uwai6ovdpc5vytn6iz02k9ce0&st=xzrunla7&dl=1",
          "https://www.dropbox.com/scl/fi/b2gziad8fmgr6idj13wsh/07-Paranoia-Nuclear.mp3?rlkey=qxnn6evczk3karxifl13scfn5&st=5xpufk9b&dl=1",
          "https://www.dropbox.com/scl/fi/51fbn7pzp34sve1m8qqpy/08-Descanse-Em-Paz.mp3?rlkey=denc78cbhxjftquv0q6p9cuqc&st=ta3n8hdt&dl=1",
          "https://www.dropbox.com/scl/fi/dmo4rxlat1m29rscy2qso/09-Fora-Eu.mp3?rlkey=5cjluh4596p5yrdxu6tfsk4aw&st=ya2vgp34&dl=1",
          "https://www.dropbox.com/scl/fi/2a0b0arbnnz2k0swhhw8b/10-Aviso-Final.mp3?rlkey=l2mzfjnxehmtosbh7esgpecli&st=7es97ele&dl=1",
          "https://www.dropbox.com/scl/fi/k5zfl8gvcj19ocgogoblu/11-Zona.mp3?rlkey=yfrqsnvm34fdhigv4gtoggttg&st=in5s00i2&dl=1",
          "https://www.dropbox.com/scl/fi/4tcojg4q6v3ivgfvlzzzu/12-Periferia-Live-Bonus-Track-83.mp3?rlkey=iop1lk6qnl00wwl74wvqvidm9&st=5j184lzj&dl=1",
          
      ] 
      ,[
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
        "https://www.dropbox.com/scl/fi/osctenaosg65zlqvpwq9k/descanseenpaz.jpg?rlkey=oaz9fvc77uu4bxm2ugmvzhs5e&st=kx7jf9qo&dl=1",
      ] 
      ];


const criminaltrapAnticimex = [
        [
         "Daughter of pride - Anti Cimex",
         "Make my day - Anti Cimex",
         "Nailbiter - Anti Cimex",
         "New blood - Anti Cimex",
         "Pain killer - Anti Cimex",
         "Prelude E minor/Criminal trap - Anti Cimex",
         "Set me free - Anti Cimex",
         "Sister daylight - Anti Cimex",
         "Smell of silence - Anti Cimex",
         "Time to? - Anti Cimex",
         
         
        
        ],[
          "https://www.dropbox.com/scl/fi/ea1g3iidaaqmh9hvvr17a/daughter-of-pride.mp3?rlkey=kury44ls6w1xpgknzc7vk13yb&st=jpndn7f5&dl=1",
          "https://www.dropbox.com/scl/fi/8cx7pshs5myrmoyxkin7o/make-my-day.mp3?rlkey=kkc9xeglz9eqlfn382n3nwcdp&st=sinkuxb0&dl=1",
          "https://www.dropbox.com/scl/fi/acp49u80jt0vbawemeejf/nailbiter.mp3?rlkey=9tfbmbobbb2r24d851dhnimic&st=n24zrbhk&dl=1",
          "https://www.dropbox.com/scl/fi/tkubuqkdim5cv81m5temw/new-blood.mp3?rlkey=tcdewleaxw8ahxqmcrukwjewr&st=6e99kzyh&dl=1",
          "https://www.dropbox.com/scl/fi/tdbtzhg0memhju5lxznoh/pain-killer.mp3?rlkey=gcopybulsnepfl1fxt2iib8hm&st=mmluuzi7&dl=1",
          "https://www.dropbox.com/scl/fi/eb2oz7rxyznd95zwzjm7j/prelude-e-minor-criminal-trap.mp3?rlkey=wyk3xjh9lt2bdddwyq4v4clmi&st=za8bay2a&dl=1",
          "https://www.dropbox.com/scl/fi/cl8kf58ocdvuyy172bab4/set-me-free.mp3?rlkey=qacjt9rfvrdlhh2whwftatf3i&st=bst2oq86&dl=1",
          "https://www.dropbox.com/scl/fi/6h0ghxdjrto4c49ngrlk3/sister-daylight.mp3?rlkey=jzzjgdqi2s721k7vmkibmrj2x&st=jl6e3evp&dl=1",
          "https://www.dropbox.com/scl/fi/cglkq3pb8bc6uffm9wtan/smell-of-silence.mp3?rlkey=v191hzyj097b2w8k9011ryoqk&st=0620azoa&dl=1",
          "https://www.dropbox.com/scl/fi/rf3u3mk33jw5fu8o7f430/time-to.mp3?rlkey=tn3uitloueawh6eml4k5ihxwn&st=9wx2tgr6&dl=1",]
          
      ,[
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",
        "https://www.dropbox.com/scl/fi/vwuvm69w5swip3ujknsd1/criminaltrapanticimex.jpg?rlkey=cb896vzxcfj1e7ktj53ode6aa&st=79jfjkdq&dl=1",

       
       
       
      ] 
      ];

const MOB47TillsDor = [
        [
         "Bra TV - Mob 47",
         "Den Enes Brod - Mob 47",
         "Den Svenska Modellen - Mob 47",
         "Grisar I Kostym - Mob 47",
         "Jobba Tills Du Dor - Mob 47",
         "Masspsykos - Mob 47",
         "Misar Och Dod - Mob 47",
         "Moder Jord - Mob 47",
         "Pest Eller Kolera - Mob 47",
         "Punken Fostorde Mitt Liv - Mob 47",
         "På Ditt Satt - Mob 47",
         "Ratt Ska Va Ratt - Mob 47",
         "Religios Farsot - Mob 47",
         "Spela Bort Ditt Liv - Mob 47",
         "Tank Sjalv - Mob 47",
         "Ut Med Det Gamla - Mob 47"
         
        
        ],[
          "https://www.dropbox.com/scl/fi/atlq1d93j45tk60ic1vgc/bra-tv.mp3?rlkey=f010w3h987om42woeyzk360x5&st=ehospkpj&dl=1",
          "https://www.dropbox.com/scl/fi/sp03j15gvvdy7hgxa6n7m/den-enes-br_-_d.mp3?rlkey=xrt60wy5dryjc0h6x68hxko47&st=iym8jbys&dl=1",
          "https://www.dropbox.com/scl/fi/h8q4twelonspx5qnkvi4t/den-svenska-modellen.mp3?rlkey=zgw0nxxt13ppj6lh74x5t43dm&st=5t5u790h&dl=1",
          "https://www.dropbox.com/scl/fi/avlodpi67whq7r51gk183/grisar-i-kostym.mp3?rlkey=868f12dljoq31uezeu56vbbwp&st=f9wvzziw&dl=1",
          "https://www.dropbox.com/scl/fi/5pudgr0x86erttmvbx833/jobba-tills-du-d_-_r.mp3?rlkey=9zk80yi8f8px8b8rnc2zyo3u8&st=dt55xj77&dl=1",
          "https://www.dropbox.com/scl/fi/bx6kwqm80wmw38o6iag6t/masspsykos.mp3?rlkey=8f0yavulc5mcbupahxrbe3pqh&st=0h6r4g7l&dl=1",
          "https://www.dropbox.com/scl/fi/uoa60vrwi7iwe9dz6va29/mis_-_r-och-d_-_d.mp3?rlkey=i0ayrnsdgb867tyv342mj35iy&st=qsrru47d&dl=1",
          "https://www.dropbox.com/scl/fi/xuu85m6j53oxx3z2hv1zn/moder-jord.mp3?rlkey=7gsdy0n0k2bw7wui2pl2ujddp&st=a0fx5ld2&dl=1",
          "https://www.dropbox.com/scl/fi/6ys5rcqz0g6jcr4ya7bb0/pest-eller-kolera.mp3?rlkey=tw9ciqronfh9aipfmxhc09sm9&st=iedjui24&dl=1",
          "https://www.dropbox.com/scl/fi/fzpb7m3eb76ynphlbwjf7/punken-f_-_rst_-_rde-mitt-liv.mp3?rlkey=059pa8nlvmxve7sxgg4fetf00&st=m200s7om&dl=1",
          "https://www.dropbox.com/scl/fi/93iirwhjiim9npqxgu230/p-ditt-s_-_tt.mp3?rlkey=6enfarx3hdpiv7hb47s1t7ah3&st=cdj3cj51&dl=1",
          "https://www.dropbox.com/scl/fi/3c9c5561u9uoxf0qvsqa9/r_-_tt-ska-va-r_-_tt.mp3?rlkey=9yamlvfiok97mpnv74ayfwzz3&st=38bk03zj&dl=1",
          "https://www.dropbox.com/scl/fi/lojscmdf4h9u8mj3bqa96/religi_-_s-farsot.mp3?rlkey=qqili0zzjed9wiymxrkkq96hw&st=302r65jd&dl=1",
          "https://www.dropbox.com/scl/fi/vqi0hx7lean8iw2n6vajh/spela-bort-ditt-liv.mp3?rlkey=03acn2bof5uilqa3hsqq6d7ub&st=wogeb474&dl=1",
          "https://www.dropbox.com/scl/fi/io8nc0an8ifh8grsngpwb/t_-_nk-sj_-_lv.mp3?rlkey=y7wj683h1n5b4g86g7szpymur&st=0fie19y4&dl=1",
          "https://www.dropbox.com/scl/fi/c6j4fr5lqu14dohjb2c76/ut-med-det-gamla.mp3?rlkey=ol278wxw3yoxkp2saln5ytjra&st=byfzud60&dl=1",
         
        ] 
      ,[
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        "https://www.dropbox.com/scl/fi/xhuw6xflzlsryey96hk6b/Mob47Dor.jpg?rlkey=suvl28v7pfvg53kyy0ghwkfp6&st=k3dub9gx&dl=1",
        
      ] 
      ];


      const pipebomb = [
        [
        "This what i want - Front Seat Solidarity",
         "A hundred dollars - Front Seat Solidarity",
         "Board of tourism - Front Seat Solidarity",
         "Body count - Front Seat Solidarity",
         "Depression - Front Seat Solidarity",

         "Drunk punk - Front Seat Solidarity",
         "Forgotten not gone - Front Seat Solidarity",
         "Grampa - Front Seat Solidarity",
         "Hot diggety - Front Seat Solidarity",
         "Mouseteeth  - Front Seat Solidarity",

         "Selma - Front Seat Solidarity",
         "The argument - Front Seat Solidarity",
         "Trains and cops - Front Seat Solidarity",
         "We Shall Not Be Moved - Front Seat Solidarity",
        
        ],
        [
          "https://www.dropbox.com/scl/fi/jlu42l200ums43fijh0z1/01-THIS-BIKE-IS-A-PIPE-BOMB-This-Is-What-I-Want.mp3?rlkey=wb3qopvyk09vw43iblent3q3v&st=fl87n3ap&dl=1",
          "https://www.dropbox.com/scl/fi/akl8ue8lfcyurp5gvhf6z/06-THIS-BIKE-IS-A-PIPE-BOMB-A-Hundred-Dollars.mp3?rlkey=rxcpe1lx5eupsqm4vuhcictd3&st=0axufyt0&dl=1",
          "https://www.dropbox.com/scl/fi/bw58ar9pdh9v18h5m90kj/12-THIS-BIKE-IS-A-PIPE-BOMB-Board-of-Tourism.mp3?rlkey=vfcjhullg9ygrwkrt2hyvkg3n&st=83j389cx&dl=1",
          "https://www.dropbox.com/scl/fi/mri2w7mqs7uters3jem8w/03-THIS-BIKE-IS-A-PIPE-BOMB-Body-Count.mp3?rlkey=as1fyt4j4sp9781cci82eevan&st=3df2a9ac&dl=1",
          "https://www.dropbox.com/scl/fi/b4zotygrf64ffu6n6tlhk/07-THIS-BIKE-IS-A-PIPE-BOMB-Depression.mp3?rlkey=ab7lgp61eg3d66yx8wo1l0sdh&st=8q31b7z3&dl=1",

          "https://www.dropbox.com/scl/fi/3xbk3puou21cna1hozoaw/09-THIS-BIKE-IS-A-PIPE-BOMB-Drunk-Punk.mp3?rlkey=92e2aqo4e56x72392vmj6stg5&st=q1elrlas&dl=1",
          "https://www.dropbox.com/scl/fi/divjy8qlzxhli66l0t39d/14-THIS-BIKE-IS-A-PIPE-BOMB-Forgotten-Not-Gone.mp3?rlkey=h6ua297v8caavpl584qijhkka&st=wz1wea3v&dl=1",
          "https://www.dropbox.com/scl/fi/rcunk7bnd05d8nquk8jev/11-THIS-BIKE-IS-A-PIPE-BOMB-Grampa.mp3?rlkey=gi5gwt5lr2f5oeyuei3coeka1&st=j7ye5vss&dl=1",
          "https://www.dropbox.com/scl/fi/vqoxakeac17vsenodbxfd/10-THIS-BIKE-IS-A-PIPE-BOMB-Hot-Diggety.mp3?rlkey=v62l2mvysuqpj4fakr9caceyu&st=z03aqb9a&dl=1",
          "https://www.dropbox.com/scl/fi/2oy4ww39ztovxdp86541f/05-THIS-BIKE-IS-A-PIPE-BOMB-Mouseteeth.mp3?rlkey=47abzoh15cknsum97ycrordfz&st=y8sowj0h&dl=1",

          "https://www.dropbox.com/scl/fi/9r8xb2zmfdo9oja5t8rvd/02-THIS-BIKE-IS-A-PIPE-BOMB-Selma.mp3?rlkey=47qrz1jy8j1fl4gdpr4rgoag9&st=dtirpjc4&dl=1",
          "https://www.dropbox.com/scl/fi/ksoy7qi4ijp6kezysxved/08-THIS-BIKE-IS-A-PIPE-BOMB-The-Argument.mp3?rlkey=3ucr2ptlgxzm98xwq7ep49j2p&st=c19orllm&dl=1",
          "https://www.dropbox.com/scl/fi/wf2rhm9dz6h8i6chepk5p/04-THIS-BIKE-IS-A-PIPE-BOMB-Trains-and-Cops.mp3?rlkey=i8zlqh8zqkprjcvels93vyneu&st=66xeqve0&dl=1",
          "https://www.dropbox.com/scl/fi/9wfb55oykbyxvqxlanauz/13-THIS-BIKE-IS-A-PIPE-BOMB-We-Shall-Not-Be-Moved.mp3?rlkey=75zj35ea1abd7ivmrxwhbh8at&st=kbi1fstt&dl=1",
        ],
        [

        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",

        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",

        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        "https://www.dropbox.com/scl/fi/k8hex1v8wfm427uav3b11/thisbikeisapipebomb.jpg?rlkey=nhsth06d1e3db1wqifemv1cy6&st=5t6tk2zb&dl=1",
        
       
      ] 
      ];

      const elcorazondelsapoImaginacion = [
        [
         "Alto y claro - El corazón del sapo",
         "Circulos de cera - El corazón del sapo",
         "Campos - El corazón del sapo",
         "Desnudo rojo - El corazón del sapo",
         "El globo - El corazón del sapo",
         "El arbol - El corazón del sapo",
         "Juan meat for Jeremy - El corazón del sapo",
         "K.K.K. - El corazón del sapo",
         "La estatua - El corazón del sapo",
         "La noche de los cristales rotos - El corazón del sapo",
         "No me grites - El corazón del sapo",
         "Stop control - El corazón del sapo",
        
        ],
        [
          
          "https://www.dropbox.com/scl/fi/y5dwspxjai93h9v28bkbn/04-filferro-Alto-y-Claro.mp3?rlkey=njl12whca7641pu4pj9gd4rc9&st=tggdjk5y&dl=1",
          "https://www.dropbox.com/scl/fi/xl22jp8kivi098prt9ahm/05-filferro-C-rculos-de-Cera.mp3?rlkey=rm6vbj633p5huslhk6jehl27q&st=3wpdy9bv&dl=1",
          "https://www.dropbox.com/scl/fi/iwn83mdys8g7tz0th8pdz/10-filferro-Campos.mp3?rlkey=kcq2r8ui2a35vgs0k1guf73b3&st=hpsxe1yh&dl=1",
          "https://www.dropbox.com/scl/fi/h72fa42ga4stywl5fkpc5/01-filferro-Desnudo-Rojo.mp3?rlkey=skimd6ff7x06k1eiinijvucrc&st=q128eynu&dl=1",
          "https://www.dropbox.com/scl/fi/0m4fm8yerr5klznr201l8/02-filferro-El-Globo.mp3?rlkey=f7weczak17725np2zpi0rwzml&st=jskyi7ii&dl=1",
          "https://www.dropbox.com/scl/fi/asbwlfnf0mikulqd979pl/12-filferro-El-rbol.mp3?rlkey=ezpedou1i2nud43eraguky64s&st=xfacpuzt&dl=1",
          "https://www.dropbox.com/scl/fi/8as5n3ep84tr07biwtx96/11-filferro-Juan-Meat-for-Jeremy.mp3?rlkey=2e759c8bci8n8rseiralulb5n&st=y9mb7v0y&dl=1",
          "https://www.dropbox.com/scl/fi/6w3rzekogtenvr794rjyj/09-filferro-K.K.K..mp3?rlkey=3bhed1voqugw80noaxrisfvbe&st=1i1zbonp&dl=1",
          "https://www.dropbox.com/scl/fi/tvzo9u5wuut0f8zh6pl5s/06-filferro-La-Estatua.mp3?rlkey=4yu4gqc0qi1t7g56bz3l4ahhs&st=d993eea1&dl=1",
          "https://www.dropbox.com/scl/fi/q3q57jqlvhiyi1mw6xgio/03-filferro-La-Noche-de-los-Cristales-Rotos.mp3?rlkey=8c5e6kzeiqb9u3pxrtfbdw3s8&st=kq949pzr&dl=1",
          "https://www.dropbox.com/scl/fi/gjferm9sn81cl7j2xlj1v/08-filferro-No-Me-Grites.mp3?rlkey=232xzfftifwyfepcwu784950k&st=avs16sle&dl=1",
          "https://www.dropbox.com/scl/fi/ow06yivyffkowjn0kkqza/07-filferro-Stop-Control.mp3?rlkey=boknkr3ddhvl4qwn0uobqrkfb&st=1i404tvt&dl=1",
        ],
        [

        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
        "https://www.dropbox.com/scl/fi/zwnqh4ouzcstjdfs55c4l/elcorazondelsapofuego.jpg?rlkey=e9ssicwbifpq5742qxeywha7h&st=7c5j0ia3&dl=1",
       
      ] 
      ];

      const otanjodeles = [
        [
            "Brutalidad policial - Otan",
            "¿Donde? - Otan",
            "Es esta mi vida - Otan",
            "Hablas por la espalda - Otan",
            "Juventud anarquista - Otan",

            "Politicx de mierda - Otan",
            "Puto asco - Otan",
            "Servicio militar - Otan",
            "Sientate y mira - Otan",
            "Vamos a acabar con la mierda - Otan",

            "Vivisección - Otan",
        ],
        [
            "https://www.dropbox.com/scl/fi/geygpfh3p6i0uotgm6v5f/Brutalidad-policial-Otan.mp3?rlkey=iz6bsyixa5lhph36jzc8bhua1&st=jhsgawir&dl=1",
            "https://www.dropbox.com/scl/fi/pynl5c59wz60tog952f79/Donde-Otan.mp3?rlkey=q3uvd3jjlhx9fjsandg8tlvtz&st=tent3z0a&dl=1",
            "https://www.dropbox.com/scl/fi/n1o7y8x4ft1ql2ur7r7qu/Es-esta-mi-vida-Otan.mp3?rlkey=dbfia9exnsyq0857ftyerqj2t&st=uw8lq170&dl=1",
            "https://www.dropbox.com/scl/fi/g5exspfah305e9cahm6sj/Hablas-por-la-espalda-Otan.mp3?rlkey=c74c5ozh2upu9sp558gor19sv&st=qzq0bd8r&dl=1",
            "https://www.dropbox.com/scl/fi/8j3j51t7mrivroygk7krh/Juventud-anarquista-Otan.mp3?rlkey=amp6vjpknggofycnft41padme&st=70kk3zil&dl=1",

            "https://www.dropbox.com/scl/fi/w10dykizv9mvuxow5txc3/Politicx-de-mierda-Otan.mp3?rlkey=1bciahmzdu74jyolpg8hpn6f5&st=wz2kzsf5&dl=1",
            "https://www.dropbox.com/scl/fi/mmjg10gzka8moca8hsw2v/Puto-asco-Otan.mp3?rlkey=b2cs0l6a9axqiww0niw5rcepv&st=wgx64smt&dl=1",
            "https://www.dropbox.com/scl/fi/icmv8bwf42te6hmwkzizt/Servicio-Militar-Otan.mp3?rlkey=31xp160ivhk69ksp6ggd7exu1&st=l74k3l9e&dl=1",
            "https://www.dropbox.com/scl/fi/tbninw0exlfwliqexj89l/Sientate-y-mira-Otan.mp3?rlkey=c5ognb3nen9qhj713mfdayqft&st=j9ry92xw&dl=1",
            "https://www.dropbox.com/scl/fi/c6a06j7m1pheam07u2p7x/Vamos-a-acabar-con-la-mierda-Otan.mp3?rlkey=j6u44fynqfxvhkxf9m84fzw2j&st=vtdkpkgk&dl=1",

            "https://www.dropbox.com/scl/fi/l8twyxsqns3ft7f2268y3/Vivisecci-n.mp3?rlkey=xldxd1cxipbk3g3mntge7f5gm&st=ybbk6hm2&dl=1",
        ],
        [
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",

            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",

            "https://www.dropbox.com/scl/fi/lgxh9nass5j9xwsqe1n4h/otanjodeles.jpg?rlkey=9tf6fgtf1xfmjmlsi79u0r68n&st=zvdddah2&dl=1",
                
        ],
    ];

    const pussywhippedbikinikill = [
        [
         "Alien she - Bikini kill",
         "Blood one - Bikini kill",
         "For Tammy Rae - Bikini kill",
         "Hamster baby - Bikini kill",
         "Lil red - Bikini kill",

         "Magnet - Bikini kill",
         "Rebel girl - Bikini kill",
         "Speed heart - Bikini kill",
         "Star Bellied Boy - Bikini kill",
         "Star fish - Bikini kill",
         
         "Sugar - Bikini kill",
         "Tell Me So - Bikini kill",
        
      
        ],[
          "https://www.dropbox.com/scl/fi/rcueb5rwh2gqq5rev8d1v/Alien-She_spotdown.org.mp3?rlkey=wy4s9ldj681bb6zvg8q431htu&st=vwiwv680&dl=1",
          "https://www.dropbox.com/scl/fi/pyntlyyilyeuo62z06k5f/Blood-One_spotdown.org.mp3?rlkey=h4qkz22keg8t4v557dtj6vx2u&st=dfuqloln&dl=1",
          "https://www.dropbox.com/scl/fi/icxn1c2sdee3xggyotbvv/For-Tammy-Rae_spotdown.org.mp3?rlkey=2rjrgf4m0tnb5wo5zk2rremn6&st=v2g1ag6z&dl=1",
          "https://www.dropbox.com/scl/fi/y7vfy34guarznszln456x/Hamster-Baby_spotdown.org.mp3?rlkey=rdl7h1oqkpc3r8yxs77htobrb&st=355zfyox&dl=1",
          "https://www.dropbox.com/scl/fi/3uix20dloi7poffwqd80n/Lil-Red_spotdown.org.mp3?rlkey=hpq31ns079iz9n675lmkb5lzb&st=crfl6nsd&dl=1",

          "https://www.dropbox.com/scl/fi/xv3jxd45pkvrtybcfhts0/Magnet_spotdown.org.mp3?rlkey=q1w6h7q6wq1kcp3a0rjog6ti8&st=3s7tljjq&dl=1",
          "https://www.dropbox.com/scl/fi/qb7fwsig714r90pczy6zc/Rebel-Girl_spotdown.org.mp3?rlkey=5ht1119yxpq63bsr7xsy6gt25&st=c72xym07&dl=1",
          "https://www.dropbox.com/scl/fi/sh2cggwsed8bdx5l61mhm/Speed-Heart_spotdown.org.mp3?rlkey=ufwe96sanolh1s51p6rx8u6ob&st=b1wod6l7&dl=1",
          "https://www.dropbox.com/scl/fi/4aq1u8wod8kau3jwqjhzl/Star-Bellied-Boy_spotdown.org.mp3?rlkey=5r51f8iax0us1ogtx8qz72vk4&st=whs3utzr&dl=1",
          "https://www.dropbox.com/scl/fi/s7urvji9wld7voqli48t6/Star-Fish_spotdown.org.mp3?rlkey=w0anaf6jbmwac5ebdzdmbxo6k&st=drltra9k&dl=1",

          "https://www.dropbox.com/scl/fi/a04xrhazy4zsqir3toc81/Sugar_spotdown.org.mp3?rlkey=xc5tnpyzkl9eo9w0mehbqai3x&st=3s93fj25&dl=1",
          "https://www.dropbox.com/scl/fi/mlzn4otonzh0g7du6myb9/Tell-Me-So_spotdown.org.mp3?rlkey=cflvae79l209zjbacp16bqj8o&st=qttace48&dl=1",
      ] 
      ,[
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",

        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        "https://www.dropbox.com/scl/fi/yrj7w9hmr2vhvf2aa8f2d/pussywhippedbikinikill.jpg?rlkey=3b833u78jph5nxd9c8zcevx0s&st=7a4hifhh&dl=1",
        
      ] 
      ];

      const guerrasocial = [
    [
        "Barrios - Necesidad de Luchar",
        "Contrarevolución - Necesidad de Luchar",
        "Ego versus Alium - Necesidad de Luchar",
        "El camino del Progreso - Necesidad de Luchar",
        "Estructurando mentes - Necesidad de Luchar",

        "La guerra social es inevitable - Necesidad de Luchar",
        "Miradas de cristal - Necesidad de Luchar",
        "Muerte accidental de un esclavo - Necesidad de Luchar",
        "Organiza tu rabia - Necesidad de Luchar",
        "Razones de estado - Necesidad de Luchar",

        "Sociedad asalariada - Necesidad de Luchar",
        "Subir y ganar - Necesidad de Luchar",
       
    ],
    [
        "https://www.dropbox.com/scl/fi/e7yh3l2g56lt716h916ev/11-Necesidad-de-luchar-Barrios.mp3?rlkey=2xluu7kv533tiaqxfjuzpyprw&st=vyprbjo0&dl=1",
        "https://www.dropbox.com/scl/fi/fqwp1gq31eqhmjiy5p5im/03-Necesidad-de-luchar-Contrarrevoluci-n-no-olvidamos.mp3?rlkey=536igv1ofpc3v7q8r0624av92&st=wd86evup&dl=1",
        "https://www.dropbox.com/scl/fi/ncrfyn8503fmrfj0rsrb2/08-Necesidad-de-luchar-Ego-versus-alium.mp3?rlkey=pddqzxbuisttip6bbqmpzbuhk&st=21qz0bef&dl=1",
        "https://www.dropbox.com/scl/fi/nvtf7t2zblylom069erda/12-Necesidad-de-luchar-El-camino-del-progreso.mp3?rlkey=x3y0w20m1j9ilesoif7iv9hsl&st=3qmovk94&dl=1",
        "https://www.dropbox.com/scl/fi/0r28ymw0pwmezq0urbh4y/07-Necesidad-de-luchar-Estructurando-mentes.mp3?rlkey=af00blkjpy204r50mggysseu1&st=80godi77&dl=1",
        "https://www.dropbox.com/scl/fi/1v3k9q2m9kvccqsqlmkc8/01-Necesidad-de-luchar-La-guerra-social-es-inevitable.mp3?rlkey=3m6qev4zmracism5vqzhd8sv8&st=35ta4461&dl=1",
        "https://www.dropbox.com/scl/fi/4yh68pyysc81fbb92v7k3/02-Necesidad-de-luchar-Miradas-de-cristal.mp3?rlkey=mqbqbdp87m66twju0wqvt8hec&st=ac4wsis3&dl=1",  
        "https://www.dropbox.com/scl/fi/1hsepywb7n5n8vpfioy90/10-Necesidad-de-luchar-Muerte-accidental-de-un-esclavo.mp3?rlkey=tazsmqatapzcp05q0bo2xv141&st=r7yw8szr&dl=1",
        "https://www.dropbox.com/scl/fi/c963n1lu91z1ijtsidmt3/06-Necesidad-de-luchar-Organiza-tu-rabia.mp3?rlkey=coclxgugbazib18gmu5ozgjx9&st=2rw3n9xj&dl=1",    
        "https://www.dropbox.com/scl/fi/jnthka0f5urio0a4lg1fn/09-Necesidad-de-luchar-Razones-de-estado.mp3?rlkey=4g5fi7zl4k7tsqgnub7j53c6z&st=ktbgm8u8&dl=1",  
        "https://www.dropbox.com/scl/fi/oagqmh17nt7y7dkbh5q58/04-Necesidad-de-luchar-Sociedad-asalariada.mp3?rlkey=6hlpm550ht66gikrbuuobn0rp&st=37cadu4e&dl=1",
        "https://www.dropbox.com/scl/fi/to0212k4kwn3vqvugy1di/05-Necesidad-de-luchar-Subir-y-ganar.mp3?rlkey=rcnnfqk9stskrdxtqoxi3i2sm&st=fkm8ttpk&dl=1",
    ],  
    [
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",

        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",
        "https://www.dropbox.com/scl/fi/j9wfx5gmpdmmu6ou68f3e/laguerrasocialesinevitable.jpg?rlkey=722lurnhyl4j8ayimqcx7d1qa&st=7m4vg01s&dl=1",

        
    ]
];

const txacoli = [
    [
        "Bombas - Txacoli Conflict",
        "Derechos humanos - Txacoli Conflict",
        "Silencio (Instro) - Txacoli Conflict",
        "Fútbol - Txacoli Conflict",
        "Banderas - Txacoli Conflict",
        "La radio comercial (Shampain) - Txacoli Conflict",

       
       
    ],
    [
        "https://www.dropbox.com/scl/fi/yamvd6b2rp2lvfma62u16/01-Txakoly-Conflict-Bombas.mp3?rlkey=0loe6ekl7sy23lbn5otyyt1me&st=dkxy2l70&dl=1",
        "https://www.dropbox.com/scl/fi/6mc1n3a3alaslgy9xgfzj/02-Txakoly-Conflict-Derechos-humanos.mp3?rlkey=aflbgr4twsyxohaeghz2y0g5c&st=605kh6yt&dl=1",
        "https://www.dropbox.com/scl/fi/2p2foo39ls4ee2gfdw3ot/03-Txakoly-Conflict-Silencio-Instrumental.mp3?rlkey=spz7ayfz4hjbgn1m45s58zovh&st=bvr8wtsr&dl=1",
        "https://www.dropbox.com/scl/fi/0aldhzcksqeo17j74ibw3/04-Txakoly-Conflict-F-tbol.mp3?rlkey=nbo2onk0qbqz1luptgy58dcph&st=udpucgvw&dl=1",
        "https://www.dropbox.com/scl/fi/kjv86ekbgk6uawhug3vux/05-Txakoly-Conflict-Banderas.mp3?rlkey=jacskdeaw0hdnfb4wtakraw3b&st=ki2adsz1&dl=1",
        "https://www.dropbox.com/scl/fi/8lqp7rn57poeu7wwc0abw/06-Txakoly-Conflict-La-Radio-Comercial-Shampain.mp3?rlkey=tsiyh9324ogtnuu040lulrqvy&st=tdrn49tq&dl=1",
        
    ],
    [
        "https://www.dropbox.com/scl/fi/m72u2gdac28i33fb6kcx5/txacoli.jpg?rlkey=viukvt044g1seylz7rocap1gv&st=dp8tqcbk&dl=1",
        "https://www.dropbox.com/scl/fi/m72u2gdac28i33fb6kcx5/txacoli.jpg?rlkey=viukvt044g1seylz7rocap1gv&st=dp8tqcbk&dl=1",
        "https://www.dropbox.com/scl/fi/m72u2gdac28i33fb6kcx5/txacoli.jpg?rlkey=viukvt044g1seylz7rocap1gv&st=dp8tqcbk&dl=1",
        "https://www.dropbox.com/scl/fi/m72u2gdac28i33fb6kcx5/txacoli.jpg?rlkey=viukvt044g1seylz7rocap1gv&st=dp8tqcbk&dl=1",
        "https://www.dropbox.com/scl/fi/m72u2gdac28i33fb6kcx5/txacoli.jpg?rlkey=viukvt044g1seylz7rocap1gv&st=dp8tqcbk&dl=1",
        "https://www.dropbox.com/scl/fi/m72u2gdac28i33fb6kcx5/txacoli.jpg?rlkey=viukvt044g1seylz7rocap1gv&st=dp8tqcbk&dl=1",
    ]
    ];

    const activemindstt = [
        [
         "1st Of October, 2017 - Active Minds",
         "Terrorvision - Active Minds",
         "The price of exporting excellence - Active Minds",
         "Titanic - Active Minds",
         "The man who fell to earth - Active Minds",
         "Some fucker on a horse - Active Minds",
         "Fear of a secular planet - Active Minds",
         "We need to talk about Saudi Arabia - Active Minds",
         "Beware The Fuckwitted, Egotistical Tycoons - Active Minds",
         "Not my reality - Active Minds",
         "Shamima - Active Minds",
         
         
        
      
        ],[
         "https://www.dropbox.com/scl/fi/opgdiurnixhqjz5f0u5ma/01-Active-Minds-1st-Of-October-2017.mp3?rlkey=vh7jrkh17yblo3bn3d8r1z2j6&st=1a20wso1&dl=1",
         "https://www.dropbox.com/scl/fi/275o4fkc6s6afms3a3xvy/02-Active-Minds-Terrorvision.mp3?rlkey=3c77m0bioo4zqrnb61w02igrp&st=61s41z2b&dl=1",
         "https://www.dropbox.com/scl/fi/egsguqcr476h6g6d8mecg/03-Active-Minds-The-Price-Of-Sporting-Excellence.mp3?rlkey=jg4wpeh6harltoed1xszmcs2j&st=71eqqbsx&dl=1",
         "https://www.dropbox.com/scl/fi/nj2pc1z4s69rw6nebtiur/04-Active-Minds-Titanic.mp3?rlkey=ljxos1k1229s8m2ieps9lwbjo&st=cxj4l8og&dl=1",
         "https://www.dropbox.com/scl/fi/vw2nnnshkw94sj18fou8e/05-Active-Minds-The-Man-Who-Fell-To-Earth.mp3?rlkey=dpotdhosq12lapfnlrv7nkaca&st=epzmind1&dl=1",
         "https://www.dropbox.com/scl/fi/eleja6d7rd5okjxrt36vt/06-Active-Minds-Some-Fucker-On-A-Horse.mp3?rlkey=2lylsy0e7l79blv2cxy67pcg6&st=yo54395p&dl=1",
         "https://www.dropbox.com/scl/fi/tr2tnveoefq32yn575kxy/07-Active-Minds-Fear-Of-A-Secular-Planet.mp3?rlkey=nas13pziwyo55v250k0h9hbqg&st=q10ap9k0&dl=1",
         "https://www.dropbox.com/scl/fi/yeu1evr504foeypcngr1g/08-Active-Minds-We-Need-To-Talk-About-Saudi-Arabia.mp3?rlkey=tz62hqw7bofegqd0iznpb0mwh&st=phhwllm1&dl=1",
         "https://www.dropbox.com/scl/fi/zjyjsecxfg251bkoziy1z/09-Active-Minds-Beware-The-Fuckwitted-Egotistical-Tycoons.mp3?rlkey=ji6snu3iay4i1tu7nsbh03762&st=nar4qfm1&dl=1",
         "https://www.dropbox.com/scl/fi/57jxs3dyncj89x0pgee0e/10-Active-Minds-Not-My-Reality.mp3?rlkey=7eki5cts7dfv9qkifgmpvvrj4&st=ndvfi96i&dl=1",
         "https://www.dropbox.com/scl/fi/8px69spc5g32fdtjkco7r/11-Active-Minds-Shamima.mp3?rlkey=adx8hyau18l5marill5yy24ql&st=hei73tjm&dl=1",
      ]  
      ,[
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",

       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",

       "https://www.dropbox.com/scl/fi/bkks95ukbzt9tm8pc4yk9/activemindsthingsthat.jpg?rlkey=bwdoubyj2j1mhz4avegyycx4a&st=ywhdem1x&dl=1",
       
       
      ] 
      ];

      const electricWar = [
        [
         "Electric War - Little Barrie",
        "Zero Sun - Little Barrie",
        "Spektato - Little Barrie",
        "Creaky - Little Barrie",
        "’Said Soul - Little Barrie",
        "Sick 8 - Little Barrie",
        "My Now - Little Barrie",
        "Count Of Four - Little Barrie",
        ],[
         "https://www.dropbox.com/scl/fi/vnulvlptyh2asx65e87jv/01-Little-Barrie-Electric-War.mp3?rlkey=uh4myt0kk7zpmmv3khkug6rkf&st=o1n7x96n&dl=1",
        "https://www.dropbox.com/scl/fi/aaa4ipswvhjf9qyhbwkik/02-Little-Barrie-Zero-Sun.mp3?rlkey=uo65pzpkjlm8xm5k6xwagcdmd&st=z7167q1s&dl=1",
        "https://www.dropbox.com/scl/fi/dx2g8sn3c2x3pcbjbed4b/03-Little-Barrie-Spektator.mp3?rlkey=0ijioexin2jrq5lj8x6gmi5i6&st=rc1dlyim&dl=1",
        "https://www.dropbox.com/scl/fi/b8f619yddzbfwshu5w9d0/04-Little-Barrie-Creaky.mp3?rlkey=i1nbzvitb6xn0uhkgrrtrvypd&st=9283peiu&dl=1",
        "https://www.dropbox.com/scl/fi/myc1dj8mqd7s275wd1z2e/05-Little-Barrie-Said-Soul.mp3?rlkey=0s5zyckx1fl72lc3xwyxg0mit&st=rm4p60cw&dl=1",
        "https://www.dropbox.com/scl/fi/vssk4um8ra07izekoxv6z/06-Little-Barrie-Sick-8.mp3?rlkey=41qtx7l8ub5f0soiazgg7kezi&st=9wmz4vs6&dl=1",
        "https://www.dropbox.com/scl/fi/v8ahenpjgzznkqb6a4prw/07-Little-Barrie-My-Now.mp3?rlkey=a37emts6i6usa29dldo41q9bh&st=vetjp59a&dl=1",
        "https://www.dropbox.com/scl/fi/9u92zlt6gwkvc2ixuq342/08-Little-Barrie-Count-Of-Four.mp3?rlkey=e3q0myco1kgvjslpzelrk6i5s&st=k2sgfxks&dl=1",
      ] 
      ,[
        "https://www.dropbox.com/scl/fi/tojl4cz4lb1ug45bts3xf/electricwar.jpg?rlkey=sqjjw6j73ih9t0mo7zat7777f&st=84eszkrw&dl=1",
        "https://www.dropbox.com/scl/fi/tojl4cz4lb1ug45bts3xf/electricwar.jpg?rlkey=sqjjw6j73ih9t0mo7zat7777f&st=84eszkrw&dl=1",
        "https://www.dropbox.com/scl/fi/tojl4cz4lb1ug45bts3xf/electricwar.jpg?rlkey=sqjjw6j73ih9t0mo7zat7777f&st=84eszkrw&dl=1",
        "https://www.dropbox.com/scl/fi/tojl4cz4lb1ug45bts3xf/electricwar.jpg?rlkey=sqjjw6j73ih9t0mo7zat7777f&st=84eszkrw&dl=1",
        "https://www.dropbox.com/scl/fi/tojl4cz4lb1ug45bts3xf/electricwar.jpg?rlkey=sqjjw6j73ih9t0mo7zat7777f&st=84eszkrw&dl=1",
        "https://www.dropbox.com/scl/fi/tojl4cz4lb1ug45bts3xf/electricwar.jpg?rlkey=sqjjw6j73ih9t0mo7zat7777f&st=84eszkrw&dl=1",
        "https://www.dropbox.com/scl/fi/tojl4cz4lb1ug45bts3xf/electricwar.jpg?rlkey=sqjjw6j73ih9t0mo7zat7777f&st=84eszkrw&dl=1",
        "https://www.dropbox.com/scl/fi/tojl4cz4lb1ug45bts3xf/electricwar.jpg?rlkey=sqjjw6j73ih9t0mo7zat7777f&st=84eszkrw&dl=1",
        
      ]
    ];

 const trashmetal2 = [
        [
              "Bastard of Hades - Hellripper",
              "Anneliese - Hellripper",
              "Demdike (In League with the Devil) - Hellripper",
              "Within the Everlasting Hellfire - Hellripper",
              "From Hell - Hellripper",
              "Black Invocation - Hellripper",
              "Conduit Closing - Hellripper",
              "Coagulating Darkness - Hellripper",
        ],[
          "https://www.dropbox.com/scl/fi/zv2nz6geyd15slag7b0qn/01-Hellripper-Bastard-of-Hades.mp3?rlkey=o64tq3dovhbzz6wk1yjeeqfd8&st=pwsxaoze&dl=1",
        "https://www.dropbox.com/scl/fi/ghr30l6nme8c7s1f5eghm/02-Hellripper-Anneliese.mp3?rlkey=gss0w3m075rov0h76p9ymm4pp&st=op045o1p&dl=1",
        "https://www.dropbox.com/scl/fi/l0crn7an0w34gn1jiopxp/03-Hellripper-Demdike-In-League-with-the-Devil.mp3?rlkey=bzjnyuntwhartanrvfhz03gpp&st=0rwshgtp&dl=1",
        "https://www.dropbox.com/scl/fi/1j4dx8p7nwr7ivafcpo9e/04-Hellripper-Within-the-Everlasting-Hellfire.mp3?rlkey=0zhp81dix4l41473881rf44qc&st=howzv5o1&dl=1",
        "https://www.dropbox.com/scl/fi/6how13zp631a2ybufvv3w/05-Hellripper-From-Hell.mp3?rlkey=ivkr10b0kfqqh842nnaahjd36&st=eqm6lj6e&dl=1",
        "https://www.dropbox.com/scl/fi/q7zhyu146dzkg5qtdsg92/06-Hellripper-Black-Invocation.mp3?rlkey=ag6sk2j7q6ft1bm35ytm5nyqc&st=zikcr7j1&dl=1",
        "https://www.dropbox.com/scl/fi/sncduvf5gd91njksnomuv/07-Hellripper-Conduit-Closing.mp3?rlkey=q4fhcj94o3ro0664j11dvy9xy&st=ols80k42&dl=1",
        "https://www.dropbox.com/scl/fi/iach18ttpdaxy15ddmw8v/08-Hellripper-Coagulating-Darkness.mp3?rlkey=dgdi7ycvrafe26jm9fhflbau7&st=gxkpunus&dl=1",
      ] 
      ,[
        "https://www.dropbox.com/scl/fi/ioaq3c4u1j1xqixxfapcr/coagulating.jpg?rlkey=5z2i80aqehbfyh3pttzg4aoms&st=5qadij6k&dl=1",
        "https://www.dropbox.com/scl/fi/ioaq3c4u1j1xqixxfapcr/coagulating.jpg?rlkey=5z2i80aqehbfyh3pttzg4aoms&st=5qadij6k&dl=1",
        "https://www.dropbox.com/scl/fi/ioaq3c4u1j1xqixxfapcr/coagulating.jpg?rlkey=5z2i80aqehbfyh3pttzg4aoms&st=5qadij6k&dl=1",
        "https://www.dropbox.com/scl/fi/ioaq3c4u1j1xqixxfapcr/coagulating.jpg?rlkey=5z2i80aqehbfyh3pttzg4aoms&st=5qadij6k&dl=1",
        "https://www.dropbox.com/scl/fi/ioaq3c4u1j1xqixxfapcr/coagulating.jpg?rlkey=5z2i80aqehbfyh3pttzg4aoms&st=5qadij6k&dl=1",
        "https://www.dropbox.com/scl/fi/ioaq3c4u1j1xqixxfapcr/coagulating.jpg?rlkey=5z2i80aqehbfyh3pttzg4aoms&st=5qadij6k&dl=1",
        "https://www.dropbox.com/scl/fi/ioaq3c4u1j1xqixxfapcr/coagulating.jpg?rlkey=5z2i80aqehbfyh3pttzg4aoms&st=5qadij6k&dl=1",
        "https://www.dropbox.com/scl/fi/ioaq3c4u1j1xqixxfapcr/coagulating.jpg?rlkey=5z2i80aqehbfyh3pttzg4aoms&st=5qadij6k&dl=1",
        
      ]
    ];

    const trashmetal1 = [
        [
      "Hit The Lights - Metallica",
      "The Four Horsemen - Metallica",
      "Motorbreath - Metallica",
      "Jump In The Fire - Metallica",
      "(Anesthesia) Pulling Teeth - Metallica",
      "Whiplash - Metallica",
      "Phantom Lord - Metallica",
      "No Remorse - Metallica",
      "Seek & Destroy - Metallica",
      "Metal Militia - Metallica",
        ],[
          "https://www.dropbox.com/scl/fi/kvrjxcwta2llbjny788ma/Hit-The-Lights_spotdown.org.mp3?rlkey=sndxr1duen0s08hqg8j7fxe9x&st=yohjjfgr&dl=1",
"https://www.dropbox.com/scl/fi/16qnzwpkfj8jwlvq0s6tw/The-Four-Horsemen_spotdown.org.mp3?rlkey=96hsonapvmn7cafjwkonbsm1z&st=jsecso34&dl=1",
"https://www.dropbox.com/scl/fi/sff0nbcp9e0j0rz14rcfo/Motorbreath_spotdown.org.mp3?rlkey=904zl10q5dbi8w151zn439c5q&st=3kdp59ak&dl=1",
"https://www.dropbox.com/scl/fi/1ra9fkzysjdakw4pkosbv/Jump-In-The-Fire_spotdown.org.mp3?rlkey=tlaaft3j3z4rphlrj11uxm88k&st=35ri8612&dl=1",
"https://www.dropbox.com/scl/fi/k27ail8d8fr91ejfpqo7n/Anesthesia-Pulling-Teeth_spotdown.org.mp3?rlkey=j3o0eysi8g7vwgcvgee5scwal&st=jrn06fdr&dl=1",
"https://www.dropbox.com/scl/fi/uy7od7g1vk4wsj1cyfqt8/Whiplash_spotdown.org.mp3?rlkey=m8u71p4m48kvh5rxw1j0kjks6&st=31zkbvx8&dl=1",
"https://www.dropbox.com/scl/fi/l26lyb6cqyhid2t3zfz16/Phantom-Lord_spotdown.org.mp3?rlkey=havh7pfuqhag5rl7fof8k0das&st=nbzur19u&dl=1",
"https://www.dropbox.com/scl/fi/l26lyb6cqyhid2t3zfz16/Phantom-Lord_spotdown.org.mp3?rlkey=havh7pfuqhag5rl7fof8k0das&st=nbzur19u&dl=1",
"https://www.dropbox.com/scl/fi/gyouq3r2ouwp0jq8vlfwc/Seek-Destroy_spotdown.org.mp3?rlkey=9jbdiyd18rleb4xymcyespq28&st=fnkpymii&dl=1",
"https://www.dropbox.com/scl/fi/zj31bld5swo2arft4zvxo/Metal-Militia_spotdown.org.mp3?rlkey=4afua07oxwar986gdg15d9k3p&st=4uq5njcr&dl=1",
      ] 
      ,[
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",

        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        "https://www.dropbox.com/scl/fi/pyo2e0igmjg3x7ppk4aqp/killemall.jpg?rlkey=6th43cqybbidwlqpidsdb8wnz&st=dadg3vlu&dl=1",
        
        
      ]
    ];

const yellowgoat= [
    [
        "Ascension / Intro - Joel Grind",
        "Black order - Joel Grind",
        "Cross damnation - Joel Grind",
        "Descension (outro) - Joel Grind",
        "Foul spirit within - Joel Grind",
        "Grave encounters - Joel Grind",
        "Hail to cruelty - Joel Grind",
        "Hell's Master of Hell - Joel Grind",
        "The eternal one - Joel Grind",
        "Vengeance Spell - Joel Grind",
    ],[
        "https://www.dropbox.com/scl/fi/2m8c5abaybza5zvhbvan4/01-Joel-Grind-Ascension-Intro.mp3?rlkey=4ddbjbuxnw1032yjj768cbhiv&st=9ufp5xd4&dl=1",
        "https://www.dropbox.com/scl/fi/yvqmdgip04j6grp6qsgmc/07-Joel-Grind-Black-Order.mp3?rlkey=v0vks1pco13cxv5v5jkq8q3yr&st=vy51k5d3&dl=1",
        "https://www.dropbox.com/scl/fi/s46bc3mtsmu6wbler5r7j/05-Joel-Grind-Cross-Damnation.mp3?rlkey=4k3bi7focxknfdmpapfcuedgy&st=q64f7idq&dl=1",
        "https://www.dropbox.com/scl/fi/fof5deflwe23c9gmgl7nw/10-Joel-Grind-Descension-Outro.mp3?rlkey=oyz5ptw9txjvl8x64flw65qvs&st=czbl1y26&dl=1",
        "https://www.dropbox.com/scl/fi/m8qp3zw8r4q59i0wf904a/04-Joel-Grind-Foul-Spirit-Within.mp3?rlkey=m4q1vrzhlvshpem8aaghaq5lx&st=a5xbpvel&dl=1",
        "https://www.dropbox.com/scl/fi/t0bqa7oqmwme2qfo4q1rj/06-Joel-Grind-Grave-Encounters.mp3?rlkey=ckar5t55jks315u4lty7yl58b&st=zt806bvu&dl=1",
        "https://www.dropbox.com/scl/fi/dup15rlatyvb3vvddk9mm/09-Joel-Grind-Hail-to-Cruelty.mp3?rlkey=q3lbe5k823lenov0qm2lkp7x4&st=49s44f28&dl=1",
        "https://www.dropbox.com/scl/fi/23qneq8ds6419m0uozvuf/02-Joel-Grind-Hell-s-Master-of-Hell.mp3?rlkey=ucvw39k8322w3e1f3wn78x9kn&st=x03y8z7k&dl=1",
        "https://www.dropbox.com/scl/fi/jlgqt1x5d04x80hxmrqmb/08-Joel-Grind-The-Eternal-One.mp3?rlkey=2a4bk8csevriq4kzqtca8l47p&st=l73f4bvf&dl=1",
        "https://www.dropbox.com/scl/fi/td9i7pfwdeos9w0xhrfun/03-Joel-Grind-Vengeance-Spell.mp3?rlkey=ff7d88z2634efq35p92mb83c1&st=yralyuxi&dl=1",
    ],[
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
        "https://www.dropbox.com/scl/fi/8ep002dax01tmfh0bx4uk/yellowgoat.jpg?rlkey=fn2b7i68ksmepylwiylmafs48&st=e0t3grkk&dl=1",
    ],
];

const leyendatiempo= [
    [
      "Bahia de Cadiz - Camaron",
      "Homenaje a Federico - Camaron",
      "La Leyenda del Tiempo - Camaron",
      "La Tarara - Camaron",
      "Mi niña se fue a la Mar - Camaron",
      "Nana del Caballo Grande - Camaron",
      "Romance del Amargo - Camaron",
      "Tangos de la Sultana - Camaron",
      "Viejo Mundo - Camaron",
      "Volando Voy - Camaron",
    ],[
        "https://www.dropbox.com/scl/fi/c9zot9wse7oupufafiwc3/Bahia-De-Cadiz_spotdown.org.mp3?rlkey=r6mpyd0yzybm6jr6uiosazrxh&st=wly3xde4&dl=1",
        "https://www.dropbox.com/scl/fi/lj84wzkbnu03jxf1wv3r3/Homenaje-A-Federico_spotdown.org.mp3?rlkey=kx8cin6r9qt7x3ikn5nisqht9&st=b6e7oojo&dl=1",
        "https://www.dropbox.com/scl/fi/ltdaa3vau14vq5w8tefqv/La-Leyenda-Del-Tiempo_spotdown.org.mp3?rlkey=17yv58qohnxenekqpg1fhkg33&st=gupg68r7&dl=1",
        "https://www.dropbox.com/scl/fi/pc6wa1ec4uhbhi8kanpsz/La-Tarara_spotdown.org.mp3?rlkey=p6fbwkjghuwz1o42ufif6hzkl&st=4fju06oy&dl=1",
        "https://www.dropbox.com/scl/fi/gzximyurrnpchidggtf3h/Mi-Nina-Se-Fue-A-La-Mar_spotdown.org.mp3?rlkey=qc44y3deehcytbipox046wtco&st=t8wukz7i&dl=1",
        "https://www.dropbox.com/scl/fi/208f8xee14t1posaczefe/Nana-Del-Caballo-Grande_spotdown.org.mp3?rlkey=a98fdgp5oxmxtdt8sp707d7t7&st=9prrbhk5&dl=1",
        "https://www.dropbox.com/scl/fi/lzi8jrz8rgd9us1pazwlt/Romance-Del-Amargo_spotdown.org.mp3?rlkey=fqd2dtpfjkjjkxolf150p0xf8&st=bnhofy8n&dl=1",
        "https://www.dropbox.com/scl/fi/ak9vnfi75y2b71jbgm2uj/Tangos-De-La-Sultana_spotdown.org.mp3?rlkey=ow2ra1pcegwt3npjc41x9kqe9&st=oyepkn4q&dl=1",
        "https://www.dropbox.com/scl/fi/g46w2x8icwww58z0ar0sw/Volando-Voy_spotdown.org.mp3?rlkey=b4o1axp9dr3e1wk7ijqj1b594&st=nl00u3x1&dl=1",
        "https://www.dropbox.com/scl/fi/g46w2x8icwww58z0ar0sw/Volando-Voy_spotdown.org.mp3?rlkey=b4o1axp9dr3e1wk7ijqj1b594&st=tg1a8iuo&dl=1",
    ],[
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        "https://www.dropbox.com/scl/fi/v8w5v2cbhznl4o1lewbdg/leyendatiempo.jpg?rlkey=xl74g42d7cgqzndmgn5z5j990&st=4abaaubw&dl=1",
        

    ],
];

const laniñadelapueblaimalways = [
        [
         "Alone with you at the door - La niña de la puebla",
         "Because i cannot forget you - La niña de la puebla",
         "Between Brambles and Brambles - La niña de la puebla",
         "Darkness - La niña de la puebla",
         "Fate Brought Us Together - La niña de la puebla",
         "I´m always crying - La niña de la puebla",
         "If you leave - La niña de la puebla",
         "I´m always crying - La niña de la puebla",
         "In the Villages of My Andalusia - La niña de la puebla",
         "Mountain top - La niña de la puebla",
         "My pains are very big - La niña de la puebla",
         "My sister - La niña de la puebla",
         "The lass - La niña de la puebla",
         "The love of the Shepherdess - La niña de la puebla",
         "With the hope lost - La niña de la puebla",
         
        
        ],
        [
          "https://www.dropbox.com/scl/fi/oui0426vwevafl1u83sxa/12-Ni-a-de-la-Puebla-Alone-with-You-at-the-Door.mp3?rlkey=pmhs0i0uiwlg035fkg5vxde5l&st=ddam9etd&dl=1",
          "https://www.dropbox.com/scl/fi/z7hjk7gotjmg2d2wlc47b/04-Ni-a-de-la-Puebla-Because-I-Cannot-Forget-You.mp3?rlkey=zd8cpzp5mvpwb11nx6t0scu2y&st=skutykfn&dl=1",
          "https://www.dropbox.com/scl/fi/29z4jkn8kqgyqj1ntz5hf/14-Ni-a-de-la-Puebla-Between-Brambles-and-Brambles.mp3?rlkey=p2724zsburgwkpgvwbdl0u4hd&st=onnopolm&dl=1",
          "https://www.dropbox.com/scl/fi/o5y5b5wrwzk66a1islxj5/01-Ni-a-de-la-Puebla-Darkness.mp3?rlkey=l69rk6bn6axb7whki9xn8m3hq&st=iug93fw8&dl=1",
          "https://www.dropbox.com/scl/fi/sfmxtwbz38u665kcoejrc/13-Ni-a-de-la-Puebla-Fate-Brought-Us-Together.mp3?rlkey=jrfwr4gjf66lac08mwnblm8d2&st=1n8cunp1&dl=1",

          "https://www.dropbox.com/scl/fi/knsfqobw5887zjnp3jpt6/02-Ni-a-de-la-Puebla-I-m-Always-Crying.mp3?rlkey=7wgibue1wp1zvwmtzpzrcuhbx&st=rfb5vr6c&dl=1",
          "https://www.dropbox.com/scl/fi/vdkp8dc5rua50yr2q7dft/03-Ni-a-de-la-Puebla-If-You-Leave.mp3?rlkey=zyysj9wpmcjyj186rmssdqu2t&st=cs58e21l&dl=1",
          "https://www.dropbox.com/scl/fi/n15vl8s9e0k7581f4tj15/09-Ni-a-de-la-Puebla-In-the-Villages-of-My-Andalusia.mp3?rlkey=ddawcwa9m6e36rsad5tvbdv79&st=fosx3zgl&dl=1",
          "https://www.dropbox.com/scl/fi/yfsx6pfnf3zz0ucecyr9v/07-Ni-a-de-la-Puebla-Mountain-Top.mp3?rlkey=r3odnjnon0qadq7ojtkhyy9re&st=japfrr8k&dl=1",
          "https://www.dropbox.com/scl/fi/wiwqfqtjb65rmdvh0bh5f/06-Ni-a-de-la-Puebla-My-Pains-Are-Very-Big.mp3?rlkey=hb0w0g5g320eh3yxugn3t2qqo&st=54tluaso&dl=1",

          "https://www.dropbox.com/scl/fi/v427li77hitrc5x5sdcui/05-Ni-a-de-la-Puebla-My-Sister.mp3?rlkey=na7kmduf6ewdnm1wswiuy9m7h&st=1a9cr0cz&dl=1",
          "https://www.dropbox.com/scl/fi/0uvuxk62u7fifn2y5hj7a/11-Ni-a-de-la-Puebla-The-Lass.mp3?rlkey=1kr9nzab2rlc3d14oqjnl0qum&st=af37f8uj&dl=1",
          "https://www.dropbox.com/scl/fi/c90r2bd2ozwcwyxiqw3up/10-Ni-a-de-la-Puebla-The-Love-of-the-Shepherdess.mp3?rlkey=0pl32cjpm7s2210li1kl27lqq&st=i0pxsx94&dl=1",
          "https://www.dropbox.com/scl/fi/doxneqgi1myjvp1i6mf0f/08-Ni-a-de-la-Puebla-With-the-Hope-Lost.mp3?rlkey=oahtsnplybxpso38pqnfezvsv&st=evnwccpi&dl=1",
,        ],
        [

        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",

        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",

        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        "https://www.dropbox.com/scl/fi/8ns8s5nvwte7knhfvswr3/lani-adelapueblaimalways.jpg?rlkey=nk6avqz21kvvv2uac3p4tb5he&st=py2dic3y&dl=1",
        
       
      ] 
      ];



const lastkindwords = [
        [
         "Geechie Wiley - Last Kind Words",
         "Kid Prince Moore - Church Bells",
         "Robert Petway - Catfish Blues",
         "Sister O.M Terell - I'm Going To That City (No Die No More)",
         "Lottie Kimbrough - Rolling Log",

         "Louis McDaniels & Gid Smith - It's Hard To Believe You Sweet Love",
         "Lulu Jackson - Careless Love",
         "Robert Wilkins - It's No Way To Get Along",
         "It's No Way To Get Along – The Anglin Brothers - Money Cannot Buy Your Soul",
         "Blind Willie & Kate McTell - Don't Let Nobody Turn You 'Round",

         "Cannon's Jug Stompers - I'm Going To Germany",
         "Isaiah Nettles - It's Cold In China",
         "Memphis Minnie & Kansas Joe McCoy - I Called You This Morning",
         "Edward Clayborn - Death Is Only A Dream",
        ],
        [
         "https://www.dropbox.com/scl/fi/q4s87z4lurn4iox1bk5g2/01-Various-Artists-Geechie-Wiley-Last-Kind-Words.mp3?rlkey=k86qnq7vocfm3yh5t0hqs8rbl&st=o1dpbel9&dl=1",
         "https://www.dropbox.com/scl/fi/ia10zxmzgj0mr9vk4leny/02-Various-Artists-Kid-Prince-Moore-Church-Bells.mp3?rlkey=yq5xq91o3ez59lta40y9mdiq6&st=ja5x26ng&dl=1",
         "https://www.dropbox.com/scl/fi/8q1t35ochyt4kvjuanmml/03-Various-Artists-Robert-Petway-Catfish-Blues.mp3?rlkey=ouoed0w4xcjyjbixopvv34hi9&st=ep9oy7g8&dl=1",
         "https://www.dropbox.com/scl/fi/rym5kby3ppf48wjx38oge/04-Various-Artists-Sister-O.M-Terell-I-m-Going-To-That-City-No-Die-No-More.mp3?rlkey=8h937p7a4cppb508ekwxhmsee&st=ksqrmna0&dl=1",
         "https://www.dropbox.com/scl/fi/lxa476oceytaqtp6si5kw/05-Various-Artists-Lottie-Kimbrough-Rolling-Log.mp3?rlkey=us04m84pmd2i0r3qc4sj2dj98&st=l574qie6&dl=1",

         "https://www.dropbox.com/scl/fi/8s7iy77jnq4suq6g59bh9/06-Various-Artists-Louis-McDaniels-Gid-Smith-It-s-Hard-To-Believe-You-Sweet-Love.mp3?rlkey=1mf5jjhwkklqasqen33itvg1u&st=26k7cvpr&dl=1",
         "https://www.dropbox.com/scl/fi/x85fx2ghchsr806boki5q/07-Various-Artists-Lulu-Jackson-Careless-Love.mp3?rlkey=my0bptrnb7bg34afis7ky9frr&st=jhka4nzb&dl=1",
         "https://www.dropbox.com/scl/fi/lni4pg5mejgngkwnsvwsr/08-Various-Artists-Robert-Wilkins-It-s-No-Way-To-Get-Along.mp3?rlkey=bajb43l1cejc3crrtwcxnle3i&st=6zx5j9nd&dl=1",
         "https://www.dropbox.com/scl/fi/pmkjcs621wys5q16ke7iq/09-Various-Artists-It-s-No-Way-To-Get-Along_-The-Anglin-Brothers-Money-Cannot-Buy-Your-Soul.mp3?rlkey=k8wec3b81objqqsqq0b7e6q88&st=ig6xoxjg&dl=1",
         "https://www.dropbox.com/scl/fi/adhbgzsytma9qye56zaer/10-Various-Artists-Blind-Willie-Kate-McTell-Don-t-Let-Nobody-Turn-You-Round.mp3?rlkey=aair3pfv9z0uknk4zp8k41edf&st=2zv3nzha&dl=1",
         
         "https://www.dropbox.com/scl/fi/sh7v8xuw38rsdgvbdxs8r/11-Various-Artists-Cannon-s-Jug-Stompers-I-m-Going-To-Germany.mp3?rlkey=13uqzsh0doloyaszdxvwakmw5&st=dl6gt3lj&dl=1",
         "https://www.dropbox.com/scl/fi/exvltue8i309b984jtaqh/12-Various-Artists-Isaiah-Nettles-It-s-Cold-In-China.mp3?rlkey=ytohs74h4za55uu2cutrwkyu7&st=nh5613a4&dl=1",
         "https://www.dropbox.com/scl/fi/hmcsthso4c9j81xeeticu/13-Various-Artists-Memphis-Minnie-Kansas-Joe-McCoy-I-Called-You-This-Morning.mp3?rlkey=krw7phof1ukcsn3x20dwwqg27&st=qx0c5c8h&dl=1",
         "https://www.dropbox.com/scl/fi/psu0av90wgx3hzgto050i/14-Various-Artists-Edward-Clayborn-Death-Is-Only-A-Dream.mp3?rlkey=0xpgozg50teljr6s0sotzn0nb&st=yxhd8dgx&dl=1",
        ],
        [

        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",

        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",

        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        "https://www.dropbox.com/scl/fi/yvfqn0zgms91hkpt7ryg6/lastkindwords.jpg?rlkey=4wref5buwm71qh1jgfc5xwuk4&st=fcsrflpj&dl=1",
        
      ] 
      ];

      const zaybx = [
        [
         "Los A-tunes - Atraco a pez espada",
          "Blackball Bandits - Night Of The Vampire",
          "Los Tocadiscos - La cosa",
          "Johnny & the Waves - Battlescar",
          "I Fat Tones - La Sorella Di Christine",

          "Gein and the Graverobbers - Spectre Stomp",
          "LHD - Black Mask",
          "Los Surfistas Basura - Fin de la historia",
          "Los Banditos - Los Banditos",
          "Perro Agradecido - Cum Ea Ita Sint",

          "Pelo Mono - Sonido Amazonico",
          "Robert Johnson and Punchdrunks - Delirium Bullonate",
          "The Obsidians - Notre Histoire",
          "Toro Jones - Night Of The Fly",
          "Urban Zotel & Vid Jamnik - Summer Getaway",

          "Thálasses - ¿Quien Sera?",
          "The Surf Raiders - Rampage",
          "The Spiratones - Coach Surfer (Live)",
          "Die Zorros - Der Lachende Sarg",
          "Bronco Jedson - One Two Three Four",
        ],
        [
         "https://www.dropbox.com/scl/fi/892trqyzqcptzpibil4qj/01-Los-A-tunes-Atraco-a-pez-espada.mp3?rlkey=qv0luztb8kivngxs9t09kfvtj&st=48e83dk5&dl=1",
      "https://www.dropbox.com/scl/fi/4wwx9ekcbpbos7lmd2zmk/02-Blackball-Bandits-Night-Of-The-Vampire.mp3?rlkey=cwzwm2a0eb9ui009m7zxpivyv&st=pgaylkw5&dl=1",
      "https://www.dropbox.com/scl/fi/dzq65xd0hhi1qy3vdkjja/03-Los-Tocadiscos-La-cosa.mp3?rlkey=odmuagu8acle94sx25lrohu79&st=pa9ttqwy&dl=1",
      "https://www.dropbox.com/scl/fi/zwnf9k7lq0a47avg8am81/04-Johnny-the-Waves-Battlescar.mp3?rlkey=t69hhy23ge5mdsg1buks7dpyb&st=emfjd4cs&dl=1",
      "https://www.dropbox.com/scl/fi/0h0wnsl6ilq7jlo3ynqrj/06-I-Fat-Tones-La-Sorella-Di-Christine.mp3?rlkey=ilm16j6akpb7vhqvtn58ivvmm&st=r8ft7ia0&dl=1",

      "https://www.dropbox.com/scl/fi/zqjj6ybutu5pxb92v5z16/05-Gein-and-the-Graverobbers-Spectre-Stomp.mp3?rlkey=dnhp6pdem61wsaa2vpnux30wu&st=0szjtnn4&dl=1",
      "https://www.dropbox.com/scl/fi/1l36myjprjt8axyovhcpp/07-LHD-Black-Mask.mp3?rlkey=brxdvb7o56wutbq7l46fc2dd1&st=pm41z77v&dl=1",
      "https://www.dropbox.com/scl/fi/clj6yajzalufm0mdhuc35/08-Los-Surfistas-Basura-Fin-de-la-historia.mp3?rlkey=ayvdk3gtoo2yivoxgbwozxwla&st=waqinuyg&dl=1",
      "https://www.dropbox.com/scl/fi/bkjxxijc4yeclusltar7g/09-Los-Banditos-Los-Banditos.mp3?rlkey=tbzqix6yxwzts2lsa5mchvpwp&st=6zw3d6ju&dl=1",
      "https://www.dropbox.com/scl/fi/4w2p8uh4ihc2s6hrz375f/10-Perro-Agradecido-Cum-Ea-Ita-Sint.mp3?rlkey=achrtqso2vydjd6uqmkq983h1&st=b0lros6r&dl=1",

      "https://www.dropbox.com/scl/fi/jgxpv7jgkl5nyrkrc7kh6/11-Pelo-Mono-Sonido-Amazonico.mp3?rlkey=x1lt9vt4jd1ek031hq5vgfg27&st=5z3ezyo6&dl=1",
      "https://www.dropbox.com/scl/fi/rjn7w7q1rttfvojza1zvt/12-Robert-Johnson-and-Punchdrunks-Delirium-Bullonate.mp3?rlkey=4q9vnb6os3fl5u281ld8k2yca&st=6b5mf7jr&dl=1",
      "https://www.dropbox.com/scl/fi/4w2p8uh4ihc2s6hrz375f/10-Perro-Agradecido-Cum-Ea-Ita-Sint.mp3?rlkey=achrtqso2vydjd6uqmkq983h1&st=rgpj47l5&dl=1",
      "https://www.dropbox.com/scl/fi/h8jkgo7lsa8an2h8g0354/14-Toro-Jones-Night-Of-The-Fly.mp3?rlkey=fs4didp34i2vg4zzkkxuw6cdo&st=ict7lb2c&dl=1",
      "https://www.dropbox.com/scl/fi/mhklhkf7caw74h79b9t2i/15-Urban-Zotel-Vid-Jamnik-Summer-Getaway.mp3?rlkey=wzsqr1suxdby96cinb5waesgd&st=pwpiys0u&dl=1",

      "https://www.dropbox.com/scl/fi/mum7bmzzjcvdphu57lsnh/16-Th-lasses-Quien-Sera_.mp3?rlkey=8pvxbtu8c4ov6jfgd4mc4aoog&st=alxsdfcr&dl=1",
      "https://www.dropbox.com/scl/fi/coxw1xhf7255a06h15uz5/17-The-Surf-Raiders-Rampage.mp3?rlkey=8r59rceaf92ug56p1ibc4azsh&st=8wtegoy0&dl=1",
      "https://www.dropbox.com/scl/fi/j7hhwznv5aytdf1cwhlx9/18-The-Spiratones-Coach-Surfer-Live.mp3?rlkey=urdjivcld66jsmoluizm56uuz&st=7arskff7&dl=1",
      "https://www.dropbox.com/scl/fi/h365wfw0qk45adb3o62p6/19-Die-Zorros-Der-Lachende-Sarg.mp3?rlkey=4p2s972khlqn4gbzin74fsoi3&st=lgplyple&dl=1",
      "https://www.dropbox.com/scl/fi/2iytfby7568u7marwg5ox/20-Bronco-Jedson-One-Two-Three-Four.mp3?rlkey=4wc98pfsf8ay4kflxnrzhap3q&st=5risa0y8&dl=1",
        ],
        [

        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
    
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
    
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",

        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
        "https://www.dropbox.com/scl/fi/zqu4tixprhj8jyppmvtoy/zaybx.jpg?rlkey=fagp11q07i53y4r2iroez3rgn&st=f8gg8xct&dl=1",
 
        
      ] 
      ];

      const surfites = [
        [
         "Launch Pad - The Surfites",
          "Comet´s Tail - The Surfites",
          "Space Mover - The Surfites",
          "Moon Buggy - The Surfites",
          "Little Rocket Mill - The Surfites",
          "Rainy Days In Space - The Surfites",
          "Around The Galaxy - The Surfites",
          "Danger Ahead - The Surfites",
          "Space Encounter - The Surfites",
          "Far And Beyond - The Surfites",
          "Marching Robots - The Surfites",
          "Mercurian Surf Stomp - The Surfites",
          "Space Coach - The Surfites",
          "Moon Made - The Surfites",
          "Planetary Stroll - The Surfites",
          "Bonus Track - The Surfites",
        ],
        [
         "https://www.dropbox.com/scl/fi/zfso4gxeinqiit5o3d7am/Launch-Pad_spotdown.org.mp3?rlkey=ruwbt187dip0l01960ogbybfn&st=jph0oili&dl=1",
      "https://www.dropbox.com/scl/fi/0nd7b8h2r0y2rxczhjcb1/Comet-s-Tail_spotdown.org.mp3?rlkey=3x98o89iiu5n7kxxi5e5zcfkc&st=1xk1dcq4&dl=1",
      "https://www.dropbox.com/scl/fi/qvrp1dekl6ubxhlca1mqc/Space-Mover_spotdown.org.mp3?rlkey=iwj5a97c6agcsxqsb4id89hri&st=59c7ekbj&dl=1",
      "https://www.dropbox.com/scl/fi/hjbhgs4nv356mjlgi0cxi/Moon-Buggy_spotdown.org.mp3?rlkey=xqkc2gpl83mxzsi6smpwe5urb&st=84okl2ti&dl=1",
      "https://www.dropbox.com/scl/fi/72z8y3acr22sycqd2wxvh/Little-Rocket-Mill_spotdown.org.mp3?rlkey=zp57pjlhl7nt14xy0nl2hkw28&st=9v7thxed&dl=1",
      "https://www.dropbox.com/scl/fi/torylk4kgabynpo4xa79z/Rainy-Days-In-Space_spotdown.org.mp3?rlkey=xa4pjs9bt92v4kdb7m7ff05ak&st=0p71ag4d&dl=1",
      "https://www.dropbox.com/scl/fi/u9gzb8p01ufevidk0doqe/Around-The-Galaxy_spotdown.org.mp3?rlkey=h4pnx9icilv71r000l7dr8t88&st=w5t1mdzy&dl=1",
      "https://www.dropbox.com/scl/fi/3lkjamh6h36ix82mv3i0d/Danger-Ahead_spotdown.org.mp3?rlkey=0jh3s7fo7sufob5fl7uzwytug&st=l3cakqk8&dl=1",
      "https://www.dropbox.com/scl/fi/v084y90mcynthdro63r6g/Space-Encounter_spotdown.org.mp3?rlkey=bydqfq18fvmjn9cva9yw24cqz&st=1yh8kosu&dl=1",
      "https://www.dropbox.com/scl/fi/dcu10zwi4xxfanhwyq9dk/Far-And-Beyond_spotdown.org.mp3?rlkey=i4uzmytv7801ea2pyzfocsm8d&st=3f10fni4&dl=1",
      "https://www.dropbox.com/scl/fi/5f831oe3w9oac6sup71k9/Marching-Robots_spotdown.org.mp3?rlkey=inf3ajsvnpos7avv1qq63vcpz&st=8rwngk9q&dl=1",
      "https://www.dropbox.com/scl/fi/eqgca05o46nrqobecbjny/Mercurian-Surf-Stomp_spotdown.org.mp3?rlkey=n7zuny5wwm40t45tqca0i1kzz&st=tiu61kbv&dl=1",
      "https://www.dropbox.com/scl/fi/3k1119ul4v6fg7ov7m4c9/Space-Coach_spotdown.org.mp3?rlkey=jyntcix5hc0o2dyhbuui3nb64&st=dvlamn0k&dl=1",
      "https://www.dropbox.com/scl/fi/y4s90c5y5edsnkbrpk46o/Moon-Made_spotdown.org.mp3?rlkey=spfs299pgb1d3pdtgmazco5i8&st=tgnm4bxl&dl=1",
      "https://www.dropbox.com/scl/fi/9qykokc696m415w1ks90s/Planetary-Stroll_spotdown.org.mp3?rlkey=ee3aovgtt11z9393bszdltzt7&st=ce27953s&dl=1",
      "https://www.dropbox.com/scl/fi/uy2exr3cn8c9774bt25jg/Bonus-Track_spotdown.org.mp3?rlkey=dqcyv92nmjy53a9j1u1bxsqui&st=zljcjmj1&dl=1",
        ],
        [

         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
         "https://www.dropbox.com/scl/fi/kyq0s7vp9wsc6xcjnwlgy/surfites-escapades-in-space-LP.jpg?rlkey=u5y4oow6ofk7gc75ni2gnr5jf&st=y9kfvz2o&dl=1",
   
 
        
      ] 
      ];

         const unhombresolo = [
        [
         "Sobre otra ruta - Decima Victima",
          "La Frontera Perdida - Decima Victima",
          "Cautivo y Desarmado - Decima Victima",
          "Noctámbulo - Decima Victima",
          "Un Hombre Solo - Decima Victima",
          "En la Rebelión - Decima Victima",
          "Tierra Negra - Decima Victima",
          "Una Vez Más - Decima Victima",
          "Contra La Naturaleza - Decima Victima",
          "Es Solo el Comienzo - Decima Victima",
        ],
        [
        "https://www.dropbox.com/scl/fi/r1xowvyek0jju5w008wee/01.mp3?rlkey=s61lcu0no5h09qajcd0tdvf0u&st=qesucfff&dl=1",
        "https://www.dropbox.com/scl/fi/geh4ked8ht8s6fexlq49z/02.mp3?rlkey=clcuzkz7ks2imr5aie4lqytg9&st=v9tuekxa&dl=1",
        "https://www.dropbox.com/scl/fi/1dsyv9qzra1oy21uficpl/03.mp3?rlkey=a8vwv7gxhgzmlxpt2rw6bs7c5&st=jhddu9v9&dl=1",
        "https://www.dropbox.com/scl/fi/c0raczlku0immdyn9el5s/04.mp3?rlkey=jtz4l4viz6flvokyniehsjvt9&st=lhe4rnxp&dl=1",
        "https://www.dropbox.com/scl/fi/svdwcg3bgpoh5pcppbsav/05.mp3?rlkey=4ijdqicqlqjhxjtqf5zyikozk&st=hd4spaku&dl=1",
        "https://www.dropbox.com/scl/fi/uw5jc9yffqpjfgbgodpsg/06.mp3?rlkey=8jmaybe59xy92pfje1ernizoz&st=nmh8vgd2&dl=1",
        "https://www.dropbox.com/scl/fi/3egz1mrl9r1ho6fobossx/07.mp3?rlkey=5w5afldm9k4vpm36l8as8com7&st=rd9qc2cp&dl=1",
        "https://www.dropbox.com/scl/fi/s103xzfh5s6kummxi2r32/08.mp3?rlkey=a7y9ecu6psk1fp0kgfc16d4zu&st=p423b75z&dl=1",
        "https://www.dropbox.com/scl/fi/u8al07a3w1ws555v120v8/09.mp3?rlkey=ev2cbtuse24qstpz2uk24ohtf&st=8wzng2xh&dl=1",
        "https://www.dropbox.com/scl/fi/z879qwgqhv5v04pclio7f/10.mp3?rlkey=0mcft3riwg1wz3b3o6epy25o9&st=rvkx703j&dl=1",
        ],
        [

         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
         "https://www.dropbox.com/scl/fi/gnr1ihkoyek0aev9urhtg/unhombresolodecimavictima.jpg?rlkey=e6akqcoirhqyh4dfcmn5tz5ye&st=1awogm8x&dl=1",
   
 
        
      ] 
      ];

       const wholemistery = [
        [
         "This area - Pol Pot",
          "What you are - Pol Pot",
          "Mist of passion - Pol Pot",
          "The one - Pol Pot",
          "Whole mistery - Pol Pot",
          "We need lasers- Pol Pot",
          "Riding the storm - Pol Pot",
          "Time must die - Pol Pot",
          "Eisbar - Pol Pot",
        ],
        [
         "https://www.dropbox.com/scl/fi/wbxc2t1p32xllwpfpekjp/01-Pol-Pot-This-area.mp3?rlkey=zxuvka8sj41b3v8mklapc9vv0&st=u1d9ehlx&dl=1",
        "https://www.dropbox.com/scl/fi/tv0gd1hzizztd0yqf4rz1/02-Pol-Pot-What-you-are.mp3?rlkey=ulo4afz2xtmkxh9hwqr8pvpd7&st=zek249gu&dl=1",
        "https://www.dropbox.com/scl/fi/3rcoye67d509lm17nre4t/03-Pol-Pot-Mist-of-passion.mp3?rlkey=d2ni3gsx9mt2v2o9du80m7pg1&st=ywembue8&dl=1",
        "https://www.dropbox.com/scl/fi/38u16ysniy56wms4sdtxw/04-Pol-Pot-The-one.mp3?rlkey=54volm5ndx9xaupyv7pxx96hi&st=7028oqec&dl=1",
        "https://www.dropbox.com/scl/fi/1f7koq95e1xzgpuxme02z/05-Pol-Pot-Whole-mistery.mp3?rlkey=mcr2km6btojymvdbj757gbd6b&st=odz15zbp&dl=1",
        "https://www.dropbox.com/scl/fi/qlbwqw52nbwd806vxizdf/06-Pol-Pot-We-need-lasers.mp3?rlkey=2y3fy2w2w584zs45snny0c11k&st=e15dy2nz&dl=1",
        "https://www.dropbox.com/scl/fi/lekmj3nni0nmgtxrd3z49/07-Pol-Pot-Riding-the-storm.mp3?rlkey=5ui5i14ok1vvh32wno9obpzrn&st=7bff4yts&dl=1",
        "https://www.dropbox.com/scl/fi/114i9j6geihke9e8nx6n7/08-Pol-Pot-Time-must-die.mp3?rlkey=3ap60xotninlxgk47qg3rbx2p&st=vse7e120&dl=1",
        "https://www.dropbox.com/scl/fi/624k153q9epwpsn9hvfzn/09-Pol-Pot-Eisbar.mp3?rlkey=qcrdotg21fyn299df27jm7gpn&st=t0tgqomr&dl=1",
        ],
        [

        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
        "https://www.dropbox.com/scl/fi/0wj8kyo00tavp7srb3k9q/polpotwhole.jpg?rlkey=k2g95woghtmkdiyux5jlq75iq&st=kr70a10q&dl=1",
   
 
        
      ] 
      ];

       const minorthreatdemo = [
        [
          "Minor Threat - Minor Threat",
          "Minor Threat - Stand Up",
          "Minor Threat - Seeing Red",
          "Minor Threat - Bottled Violence",
          "Minor Threat - Small Man Big Mouth",
          "Minor Threat - Straight Edge",
          "Minor Threat - Guilty Of Being White",
          "Minor Threat - I Don´t Want To Hear It",
        ],
        [
        "https://www.dropbox.com/scl/fi/spbxuan73a4fo4inbasb8/01-Minor-Threat-Minor-Threat-Version.mp3?rlkey=v4rieys9lk58dtzqzavdq8ror&st=1ozw3esh&dl=1",
        "https://www.dropbox.com/scl/fi/ycxnscwz5e1w8y7it0kme/02-Minor-Threat-Stand-Up-Version.mp3?rlkey=i38mf7ti8phnw93azblozow9z&st=n9rumyuz&dl=1",
        "https://www.dropbox.com/scl/fi/0mnxes85imz3qssnnoxik/03-Minor-Threat-Seeing-Red-Version.mp3?rlkey=r1r08yu5ueg7sipue94gftr4v&st=etnuwcbx&dl=1",
        "https://www.dropbox.com/scl/fi/bid4px5pal80javac6axt/04-Minor-Threat-Bottled-Violence-Version.mp3?rlkey=21mrzo6r6idrf1hp9t1yrhqft&st=uxnh8fre&dl=1",
        "https://www.dropbox.com/scl/fi/3jo1kkrb8fls6vky221g3/05-Minor-Threat-Small-Man-Big-Mouth-Version.mp3?rlkey=u49zg8nr5yq1jnz7xbw3e6a7r&st=f7ecgd01&dl=1",
        "https://www.dropbox.com/scl/fi/9hkpugontvr30mr3b2s45/06-Minor-Threat-Straight-Edge-Version.mp3?rlkey=t8h4d9il372k1jpi6nzwa53fr&st=8e4imlyj&dl=1",
        "https://www.dropbox.com/scl/fi/29ft0ef9ywcs20y6qy4ev/07-Minor-Threat-Guilty-Of-Being-White-Version.mp3?rlkey=d5npo3eaeoqz0wz4zgp1152j8&st=hopcrfrz&dl=1",
        "https://www.dropbox.com/scl/fi/jik0ugf7qpr5x75zs0zoa/08-Minor-Threat-I-Don-t-Want-To-Hear-It-Version.mp3?rlkey=bw6qva1i4wqzm3k6ttvfziydt&st=u7kzs8wp&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/e24si03bygsb1e13f3ehn/minorthreatdemo.jpg?rlkey=pilfkvptzj8uhjbq6zgldfcah&st=cc3ubw82&dl=1",
        "https://www.dropbox.com/scl/fi/e24si03bygsb1e13f3ehn/minorthreatdemo.jpg?rlkey=pilfkvptzj8uhjbq6zgldfcah&st=cc3ubw82&dl=1",
        "https://www.dropbox.com/scl/fi/e24si03bygsb1e13f3ehn/minorthreatdemo.jpg?rlkey=pilfkvptzj8uhjbq6zgldfcah&st=cc3ubw82&dl=1",
        "https://www.dropbox.com/scl/fi/e24si03bygsb1e13f3ehn/minorthreatdemo.jpg?rlkey=pilfkvptzj8uhjbq6zgldfcah&st=cc3ubw82&dl=1",
        "https://www.dropbox.com/scl/fi/e24si03bygsb1e13f3ehn/minorthreatdemo.jpg?rlkey=pilfkvptzj8uhjbq6zgldfcah&st=cc3ubw82&dl=1",
        "https://www.dropbox.com/scl/fi/e24si03bygsb1e13f3ehn/minorthreatdemo.jpg?rlkey=pilfkvptzj8uhjbq6zgldfcah&st=cc3ubw82&dl=1",
        "https://www.dropbox.com/scl/fi/e24si03bygsb1e13f3ehn/minorthreatdemo.jpg?rlkey=pilfkvptzj8uhjbq6zgldfcah&st=cc3ubw82&dl=1",
        "https://www.dropbox.com/scl/fi/e24si03bygsb1e13f3ehn/minorthreatdemo.jpg?rlkey=pilfkvptzj8uhjbq6zgldfcah&st=cc3ubw82&dl=1",
      
      ] 
      ];

       const sweepingpromiseshunger = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          "Sweeping Promises - Upright",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          "Sweeping Promises - Trust",
        ],
        [
        "https://www.dropbox.com/scl/fi/p3n5olyjkx8l5cp3zvmfk/01-Sweeping-Promises-Hunger-for-a-Way-Out.mp3?rlkey=yk9wep5sbr1798dqii35rf9zv&st=ujfhexrw&dl=1",
        "https://www.dropbox.com/scl/fi/kaelkr38p7rfj4uiy5clu/02-Sweeping-Promises-Cross-Me-Out.mp3?rlkey=xdfphsqbqnzhgeszelnjm6tcl&st=sllgv4vo&dl=1",
        "https://www.dropbox.com/scl/fi/00y7dsowr7at125cli43v/03-Sweeping-Promises-Blue.mp3?rlkey=xvenwik7uu7g92wq0chr3q5ky&st=s09zt2iv&dl=1",
        "https://www.dropbox.com/scl/fi/pzwrfvjuv2n3fdo3175ah/04-Sweeping-Promises-Out-Again.mp3?rlkey=chzofh9ivhppmp4lphb8umfko&st=697z758r&dl=1",
        "https://www.dropbox.com/scl/fi/vgbted3unhweo1fua5sy6/05-Sweeping-Promises-Safe-Now.mp3?rlkey=nimwng5ifp819av9b94i21bji&st=s7eagn1k&dl=1",
        "https://www.dropbox.com/scl/fi/brb55xt41fg5dn77lli97/06-Sweeping-Promises-Falling-Forward.mp3?rlkey=4zegm9knj5dhc10dbk23oibx3&st=khe3raqc&dl=1",
        "https://www.dropbox.com/scl/fi/176jbo0m1oxwn9clovt7s/07-Sweeping-Promises-Upright.mp3?rlkey=lkh8dbtpuxcmdeu623r485unn&st=pns9fr8r&dl=1",
        "https://www.dropbox.com/scl/fi/rtj7fr8gov08ygcut5ek9/08-Sweeping-Promises-Atelier.mp3?rlkey=lz8t0i7jml6ziuz0on1nl3u7p&st=0i4cwn62&dl=1",
        "https://www.dropbox.com/scl/fi/5yuz1o19xlbjgyo79lhfn/09-Sweeping-Promises-An-Appetite.mp3?rlkey=0iy0v9u2lqqr1ovs0pdizh223&st=uzm6cp0d&dl=1",
        "https://www.dropbox.com/scl/fi/s2m0caglqnx966u10yuqi/10-Sweeping-Promises-Trust.mp3?rlkey=4kwsp964vsk8a1x46843e1cjd&st=tra1nmuy&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
      
      ] 
      ];

      //Discos sin portada ni titulos
      //
      //
      //
      //
      //

      const incababies = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          "Sweeping Promises - Upright",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          "Sweeping Promises - Trust",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          "Sweeping Promises - Trust",
        ],
        [
        "https://www.dropbox.com/scl/fi/yddi6povfa0ukzr3y9191/01-inca-babies-Devil-in-my-Room.mp3?rlkey=iy7tugkw09lgr8rmpv5n2yjh9&st=j61lsn80&dl=1",
        "https://www.dropbox.com/scl/fi/08c3vjxoz8fvfgm93nvd5/02-inca-babies-Correction-Stack.mp3?rlkey=e63qurnedm7ih7ilyogod6is6&st=2dujq7pq&dl=1",
        "https://www.dropbox.com/scl/fi/tz20jov2expnkne1u4afl/03-inca-babies-Thirst.mp3?rlkey=16xrire817qraecz6nhamyeeo&st=m7u1wele&dl=1",
        "https://www.dropbox.com/scl/fi/ap9wasbgarv8ow6io6jbg/04-inca-babies-The-Diseased-Stranger-s-Waltz.mp3?rlkey=fs21k5y6cm61wy6gcdrlaxf8l&st=1zl8se8t&dl=1",
        "https://www.dropbox.com/scl/fi/kd2snlp2koqjfzpfl2v2f/05-inca-babies-Burning-Town.mp3?rlkey=65a7xd9gjv2i5vrg32mv3zdo5&st=kn5u317f&dl=1",
        "https://www.dropbox.com/scl/fi/0acndnmeh4z76axcavoh1/06-inca-babies-The-Judge.mp3?rlkey=44xscmjcqxhcga8s5evguufae&st=dg5chath&dl=1",
        "https://www.dropbox.com/scl/fi/x5s3i3cihzc9bh8wmelr3/07-inca-babies-Daniella.mp3?rlkey=i2dzlby6jyrrx59kpebpzrz8o&st=0xn1nrdq&dl=1",
        "https://www.dropbox.com/scl/fi/hi0ckg0m6zau5sihcpnuz/08-inca-babies-Plenty-More-Mutants.mp3?rlkey=az5fyxkgpuj3ou8hc8fr9ja86&st=9pfjqh4k&dl=1",
        "https://www.dropbox.com/scl/fi/c551f53nshvrayiohzrbm/09-inca-babies-Big-Cypress.mp3?rlkey=hzw65or1pgwx9d0fmseyzzmfe&st=mvk12pf6&dl=1",
        "https://www.dropbox.com/scl/fi/dvsstueyftuenfrj1z3aa/10-inca-babies-Opium-Den.mp3?rlkey=90jy2ghw55xqyrl705wqp7tvn&st=0ixf3sgs&dl=1",
        "https://www.dropbox.com/scl/fi/sbld2z0ck3so9t2icyb9e/11-inca-babies-She-Mercenary.mp3?rlkey=ghccu6i0wtnubtk8crkr6umyy&st=a5i6ggk6&dl=1",
        "https://www.dropbox.com/scl/fi/7k8ytmfbvahcgpgau3quj/12-inca-babies-The-Lung-Knives.mp3?rlkey=uxp3qe9gz562blu49mgnqrpb7&st=ersdg9if&dl=1",
        "https://www.dropbox.com/scl/fi/17n8ddjyixwx86soqlor8/13-inca-babies-The-Interior.mp3?rlkey=e3b4idgpysnlgwn2dpxtxjers&st=er80qc7z&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
      
      ] 
      ];
      
      const juanitaylosfeosnuevanumancia = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          "Sweeping Promises - Upright",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          "Sweeping Promises - Trust",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
        ],
        [
        "https://www.dropbox.com/scl/fi/893s6vnd4n8mv9bk612n9/01-Juanita-y-Los-Feos-Vallecas.mp3?rlkey=6prvgyryb5toq38hsvvx3pbbg&st=wxjmg9d6&dl=1",
        "https://www.dropbox.com/scl/fi/qbgnxmg4sp7xy799e7vux/02-Juanita-y-Los-Feos-Escupe-en-la-tumba.mp3?rlkey=3dx3fo09b91drsdpeg26ru6x8&st=tei55vdh&dl=1",
        "https://www.dropbox.com/scl/fi/e5zktn9rx7wwow8k5n8gx/03-Juanita-y-Los-Feos-Vac-o.mp3?rlkey=h92fg6k8nb9wpefufrohvwphl&st=jmwvotbn&dl=1",
        "https://www.dropbox.com/scl/fi/ltmfao568x390ebimmy12/04-Juanita-y-Los-Feos-1816.mp3?rlkey=nto4gf23cvbenbooge4oq7z63&st=fhzqmneu&dl=1",
        "https://www.dropbox.com/scl/fi/swuu2u3n4gh1vc1z1xin8/05-Juanita-y-Los-Feos-Cien-pu-aladas.mp3?rlkey=3qcfulp46cp30vkd7r9pidy9w&st=x7550klr&dl=1",
        "https://www.dropbox.com/scl/fi/vli0tjib5vetv3h6yr06n/06-Juanita-y-Los-Feos-Nunca-volver-n.mp3?rlkey=15nhgc5dbwljgnsuhz5357k7k&st=8e8yol8i&dl=1",
        "https://www.dropbox.com/scl/fi/mdt5nooy3odi7rufqhiz5/07-Juanita-y-Los-Feos-Me-arrancar-a-los-ojos.mp3?rlkey=ztl54jadl17qmte43689mc89i&st=63gg3c7q&dl=1",
        "https://www.dropbox.com/scl/fi/km3f1gq8mfy2nc1ymcq3p/08-Juanita-y-Los-Feos-No-deber-a.mp3?rlkey=9orjlb7ustp5birnxxm007t3b&st=xxw9jzec&dl=1",
        "https://www.dropbox.com/scl/fi/i4e3m88fgxo356btru83j/09-Juanita-y-Los-Feos-En-la-casa-de-tu-madre.mp3?rlkey=z8k06irpgn8slv9qds3ot9etc&st=soft3jqn&dl=1",
        "https://www.dropbox.com/scl/fi/j90ry18a2j69zdtwwic9z/10-Juanita-y-Los-Feos-Revoluci-n-can-bal.mp3?rlkey=nmw9n4yr6cgm4lmyy563okskd&st=3rznrbb7&dl=1",
        "https://www.dropbox.com/scl/fi/pt8cwl15ugpzwk7onvl4c/11-Juanita-y-Los-Feos-Noche-m-s-negra.mp3?rlkey=mvvo2psbm4jxc0wii1jwcxfyt&st=j38mm1z5&dl=1",
        "https://www.dropbox.com/scl/fi/khzrmqu3z2cr6go8yvgeg/12-Juanita-y-Los-Feos-Se-ha-acabado.mp3?rlkey=iymt07rjjqpk9t6g591pjf1ql&st=xm9tgzg3&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
      
      ] 
      ];
      
      const blackkeyselcamino = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          "Sweeping Promises - Upright",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          "Sweeping Promises - Trust",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
        ],
        [
        "https://www.dropbox.com/scl/fi/rjugb4asz4p1kc52boo4u/Dead-and-Gone-2021-Remaster_spotdown.org.mp3?rlkey=ixg7ri71uhbwsvynh696go8xo&st=jl5qjd9v&dl=1",
        "https://www.dropbox.com/scl/fi/ads9ekwlfdzhpor3125j1/Gold-on-the-Ceiling-2021-Remaster_spotdown.org.mp3?rlkey=ld14kldtt67a7cszj6ev2lvw0&st=qosao5k5&dl=1",
        "https://www.dropbox.com/scl/fi/n1gxvbwp9uljmqw0nn7tl/Hell-of-a-Season-2021-Remaster_spotdown.org.mp3?rlkey=4rorzl0fzk7x4t3tydejdafmn&st=zeztp22e&dl=1",
        "https://www.dropbox.com/scl/fi/freesn5o9865uroswxm82/Little-Black-Submarines-2021-Remaster_spotdown.org.mp3?rlkey=uvqodi0q4stf161jf4ql3wbnh&st=ehoppzfl&dl=1",
        "https://www.dropbox.com/scl/fi/d4b15ya1dnzyrf8w5kgtx/Lonely-Boy-2021-Remaster_spotdown.org.mp3?rlkey=gcck8v0znn8cj4gytsptllzmq&st=8784msw0&dl=1",
        "https://www.dropbox.com/scl/fi/d4b15ya1dnzyrf8w5kgtx/Lonely-Boy-2021-Remaster_spotdown.org.mp3?rlkey=gcck8v0znn8cj4gytsptllzmq&st=2f5uuoss&dl=1",
        "https://www.dropbox.com/scl/fi/x7e9td22glcd4m606zm4q/Mind-Eraser-2021-Remaster_spotdown.org.mp3?rlkey=aruzx7hwbfgvhd5n1fd0asp0x&st=djr5kuwb&dl=1",
        "https://www.dropbox.com/scl/fi/751wlefimtaqpvqplcgmz/Money-Maker-2021-Remaster_spotdown.org.mp3?rlkey=omswyoziaxp7esk1snhzgco8b&st=e8byynw6&dl=1",
        "https://www.dropbox.com/scl/fi/vw9f4wgjb7u9l8xhiu0cj/Nova-Baby-2021-Remaster_spotdown.org.mp3?rlkey=opa1c6ym7bwl7noon906b5bs5&st=yu0uy2u6&dl=1",
        "https://www.dropbox.com/scl/fi/ld4rzbyj1146iqmrr330q/Run-Right-Back-2021-Remaster_spotdown.org.mp3?rlkey=0ra1s2jhd9ijukkl7pieh1cmk&st=cerdut0z&dl=1",
        "https://www.dropbox.com/scl/fi/yxmfrrw5qpjcu39xdzi8y/Sister-2021-Remaster_spotdown.org.mp3?rlkey=x9z887otb1zt9wdxp4ut1xgof&st=lz15br3q&dl=1",
        "https://www.dropbox.com/scl/fi/hu0g123argmf6la4dvufs/Stop-Stop-2021-Remaster_spotdown.org.mp3?rlkey=w8yl4gjdzhcb7r677xbdtjjcx&st=m797nhce&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
      
      ] 
      ];

      const jimmieduckCypressGrove= [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          "Sweeping Promises - Upright",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          "Sweeping Promises - Trust",
          "Sweeping Promises - Atelier",

        ],
        [
        "https://www.dropbox.com/scl/fi/ebe12g7iflo5a1hxzel1d/01-Jimmy-_Duck_-Holmes-Hard-Times.mp3?rlkey=fc4yndpl81py6gndyf7crt9l9&st=jwnt1jv1&dl=1",
        "https://www.dropbox.com/scl/fi/ihe9arncis17ltzolmr67/02-Jimmy-_Duck_-Holmes-Cypress-Grove.mp3?rlkey=0x08suzntclfo28bmjzztjw9c&st=cl0mv9j4&dl=1",
        "https://www.dropbox.com/scl/fi/s6x725qwz4xg5i2ykmrgi/03-Jimmy-_Duck_-Holmes-Catfish-Blues.mp3?rlkey=e7mcq1rx09orepg5a5wy78rkw&st=pjr1apwx&dl=1",
        "https://www.dropbox.com/scl/fi/fgv3fpfcmmadltz5r5vuw/04-Jimmy-_Duck_-Holmes-Goin-Away-Baby.mp3?rlkey=s7rxs4t2wr2f6vdw8alxf4kbk&st=mea3cipm&dl=1",
        "https://www.dropbox.com/scl/fi/gc9n8bimo4bkffqwor5zv/05-Jimmy-_Duck_-Holmes-Rock-Me.mp3?rlkey=elspon0hkd0xftngpf7cs82ur&st=ubev8xuu&dl=1",
        "https://www.dropbox.com/scl/fi/6qg3k8gr52k2fyxcin9sj/06-Jimmy-_Duck_-Holmes-Little-Red-Rooster.mp3?rlkey=vodrv3pbbh806xw1qyoseek18&st=d5mz9eik&dl=1",
        "https://www.dropbox.com/scl/fi/hnis7vbw2327xpnhyayth/07-Jimmy-_Duck_-Holmes-Devil-Got-My-Woman.mp3?rlkey=mk3jgedurgri38ubmgwwijuaq&st=x5c4o3dk&dl=1",
        "https://www.dropbox.com/scl/fi/5td5zr7qwksjrmq65zsgf/08-Jimmy-_Duck_-Holmes-All-Night-Long.mp3?rlkey=venvkkg0xtm776ta95utebhd2&st=hbvoquhn&dl=1",
        "https://www.dropbox.com/scl/fi/hulld3hws2nij6ib6mcmn/09-Jimmy-_Duck_-Holmes-Gonna-Get-Old-Someday.mp3?rlkey=1hrc66xdpfume41jubkxtojqh&st=wyblqhac&dl=1",
        "https://www.dropbox.com/scl/fi/ghe4c01ru3xrhvpx1gf4y/10-Jimmy-_Duck_-Holmes-Train-Train.mp3?rlkey=fvjf9qhq6gda0jpcpsr37neab&st=gj4cd2n9&dl=1",
        "https://www.dropbox.com/scl/fi/bqjn8slufjtye6tr2wdwc/11-Jimmy-_Duck_-Holmes-Two-Women.mp3?rlkey=qyqzm5ctqy9znfp764s7uckk4&st=rs7fv4eh&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
      
      ] 
      ];

      const gotyeboardface = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          "Sweeping Promises - Upright",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          "Sweeping Promises - Trust",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - Atelier",

        ],
        [
        "https://www.dropbox.com/scl/fi/a5onzygunu6eiqjqwrwyf/baby.mp3?rlkey=6wp97kgkqgxveb7tc8wjjbv63&st=aijaedpt&dl=1",
        "https://www.dropbox.com/scl/fi/tyol545n5ankx1w6b649x/here-in-this-place.mp3?rlkey=9ssfd7vo9f3mvfea976bo21yu&st=t4yvxz52&dl=1",
        "https://www.dropbox.com/scl/fi/wbkpamswi96eslnt1kvsy/loath-to-refuse.mp3?rlkey=lgocmxltrz7hfyanjf3zft8vx&st=53yxlh1o&dl=1",
        "https://www.dropbox.com/scl/fi/hd8l49q8sn64m4g0s8771/noir-excursion.mp3?rlkey=buuid491muqf5amll9kpryd1r&st=bdbv2hgv&dl=1",
        "https://www.dropbox.com/scl/fi/j4b8iw0fc9lir3ttpjy1y/out-here-in-the-cold.mp3?rlkey=t5jkxbtv5ygmc0fym6b2tqv1p&st=ubid202r&dl=1",
        "https://www.dropbox.com/scl/fi/0310assw9csdb3w29vnzc/out-of-my-mind.mp3?rlkey=h3fdaimrpxdxtxj2o1qtg5gbz&st=kar17so2&dl=1",
        "https://www.dropbox.com/scl/fi/6giar3078po2d8wiwyrr6/the-only-thing-i-know.mp3?rlkey=jqmo3ypkiw6nhn1jyeugvienm&st=9f4rh304&dl=1",
        "https://www.dropbox.com/scl/fi/ustkjlf75vs1tgeq9vzqa/true-to-you.mp3?rlkey=zgiuyyajnnbn82o3re7f4rrsk&st=6ewplx1o&dl=1",
        "https://www.dropbox.com/scl/fi/qo6of4oho7msss7ueffsf/untitled.mp3?rlkey=5dhz8tn0auy01z0v8iohv67xc&st=6xx63gft&dl=1",
        "https://www.dropbox.com/scl/fi/ttlf3025ph3wmmsqefbir/waiting-for-you.mp3?rlkey=1ow5pmayjtibf9lmmx9ss2w1p&st=i8g8pi7i&dl=1",
        "https://www.dropbox.com/scl/fi/lmp4w5trwxkuds9jko29v/what-do-you-want.mp3?rlkey=aap7j2gxn2ea7au2qsxes32zk&st=qrdu2igh&dl=1",
        "https://www.dropbox.com/scl/fi/mraisp51nsqqaut8ml914/wonder-why-you-want-her.mp3?rlkey=nriwnymmuoytwvp1hond2k556&st=07ajtj28&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
      
      ] 
      ];

      const lesagamemnonzaurevoir = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          "Sweeping Promises - Upright",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          

        ],
        [
        "https://www.dropbox.com/scl/fi/iicwz588jpn6d1mq61q72/01-Les-Agamemnonz-Schnell-Wie-eine-Rakete.mp3?rlkey=h6pa8euc2fy5zp8u22r6yfjw4&st=zs7xs2qn&dl=1",
        "https://www.dropbox.com/scl/fi/btilt4z15ix5xkko5s346/02-Les-Agamemnonz-Tre-Grazie.mp3?rlkey=ucwif1cn1m5hkak7to543n0t8&st=r4o014ry&dl=1",
        "https://www.dropbox.com/scl/fi/6ms02bfkeb467tc7a8gx7/03-Les-Agamemnonz-Vulkanizer.mp3?rlkey=h5e735yr2t4jd7d9i5f74u0lp&st=fia4s070&dl=1",
        "https://www.dropbox.com/scl/fi/laaxigu0j56gbmu3kadbp/04-Les-Agamemnonz-El-tremblador.mp3?rlkey=h2nb5s66z9yhy4n6bt2nyj9r0&st=h1bp48by&dl=1",
        "https://www.dropbox.com/scl/fi/gto5wqllpsfvvntu8itin/05-Les-Agamemnonz-Introduction.mp3?rlkey=ujv04x8uz26tscp9vtxbbv3ff&st=944i0f28&dl=1",
        "https://www.dropbox.com/scl/fi/tk2dlg59h3g0keterpdil/06-Les-Agamemnonz-Yuruyuzu.mp3?rlkey=hombojbho9aiv0krzsf532eiz&st=yxv9vnz8&dl=1",
        "https://www.dropbox.com/scl/fi/764exmv1h6no1kj3jgopp/07-Les-Agamemnonz-Palavas-Les-Flots.mp3?rlkey=xs7ft8fw0rncm1d0g6huodcww&st=e6ye26qb&dl=1",
        "https://www.dropbox.com/scl/fi/tyq8gx6arsf3ogo87vxew/08-Les-Agamemnonz-Br-lure-Indienne.mp3?rlkey=255ssngdwlsvgyec72cfzt97a&st=jeajf26q&dl=1",
        "https://www.dropbox.com/scl/fi/lkb8c6v14rh0oq0aoijzt/09-Les-Agamemnonz-Au-Revoir.mp3?rlkey=mku8yboc7yo6gf0xfr92rpq8b&st=9fd5lci8&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
      
      ] 
      ];

      const chilligonzalessolopiano = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          "Sweeping Promises - Upright",
          "Sweeping Promises - Atelier",
          "Sweeping Promises - An Appetit",
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Out Again",
          "Sweeping Promises - Safe Now",
          "Sweeping Promises - Falling Forward",
          
          

        ],
        [
        "https://www.dropbox.com/scl/fi/vixpteg70lq4clg2yayp1/Armellodie_spotdown.org.mp3?rlkey=80wsl3h5v4ryn6f4yycuz7zp0&st=i5fjaaen&dl=1",
        "https://www.dropbox.com/scl/fi/nut9rx4glns4h89lrarja/Basmati_spotdown.org.mp3?rlkey=h3trb6wyq4dj2jr86b7qya17o&st=ezrmqwdn&dl=1",
        "https://www.dropbox.com/scl/fi/fscyp3620l9o7653kl9bx/Bermuda-Triangle_spotdown.org.mp3?rlkey=ympfnrv1zbc1jsoqij4q0xugx&st=eudu7d5k&dl=1",
        "https://www.dropbox.com/scl/fi/blk6uuab6j1kmg6n3iqd2/C.M.-Blues_spotdown.org.mp3?rlkey=8zqtsjq6c7w0lylewrjzni4px&st=sklvmp7s&dl=1",
        "https://www.dropbox.com/scl/fi/n8pea4lp8cme4vx1wjej2/Carnivalse_spotdown.org.mp3?rlkey=53kil6eykrvcxbzlvckpydd5e&st=8lt7ufp7&dl=1",
        "https://www.dropbox.com/scl/fi/vhrmsyy72u9pl3wfoybs0/Dot_spotdown.org.mp3?rlkey=b4eoco3oqsq5cji4edkiv1bxk&st=5zif3yxh&dl=1",
        "https://www.dropbox.com/scl/fi/yz1d01l1tfsiyg5c7swag/Gentle-Threat_spotdown.org.mp3?rlkey=m9v3h1wghz77i4ut3pzw9hz4e&st=krikah0q&dl=1",
        "https://www.dropbox.com/scl/fi/shx750fs0dsjcfiv2ck8g/Gogol_spotdown.org.mp3?rlkey=t4bughqbvw0fotd2op3bqimfr&st=4ht1q7yj&dl=1",
        "https://www.dropbox.com/scl/fi/bgll2kv39q16fqx5slc6u/Manifesto_spotdown.org.mp3?rlkey=3616ote1dnltwg487l1zugvnb&st=q57f2o3m&dl=1",
        "https://www.dropbox.com/scl/fi/496fi8xachemrqfmyzgkj/Meischeid_spotdown.org.mp3?rlkey=b3t28yy7lglp7k10rbeilyt8j&st=rtnjrgwm&dl=1",
        "https://www.dropbox.com/scl/fi/llv36zo3tiskovp2es8tu/Oregano_spotdown.org.mp3?rlkey=zzigcflqnd3i2hoznw9ru2t9l&st=9si4x7u3&dl=1",
        "https://www.dropbox.com/scl/fi/ztr0vwoprbu9qr00eluby/Overnight_spotdown.org.mp3?rlkey=0p87fuuaagpt731d7wcblnsid&st=8ukiusja&dl=1",
        "https://www.dropbox.com/scl/fi/78udeb3yfgticw3lkotou/Paristocrats_spotdown.org.mp3?rlkey=jxxxd3qzax5y81j7yuubm1hw0&st=zvrdqd94&dl=1",
        "https://www.dropbox.com/scl/fi/xk8hhyfeaoehe8uplhz05/Salon-Salloon_spotdown.org.mp3?rlkey=yi42gp50yb91uaxtx7f1siqzg&st=cilc76fl&dl=1",
        "https://www.dropbox.com/scl/fi/jkibeur0ihs0ewy018k5a/The-Tourist_spotdown.org.mp3?rlkey=8t1aqek23p3h2uo8khq05z69w&st=arvi9rm0&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
        
      
      ] 
      ];

      const realitiesofwar = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          
          

        ],
        [
        "https://www.dropbox.com/scl/fi/2x1ec6nf6d6brodk95i4v/but-after-the-gig.mp3?rlkey=81gnlxp24n1wh8tgt8afmwnyq&st=ta1qj90l&dl=1",
        "https://www.dropbox.com/scl/fi/rld1fpyz7bum0bcutamr6/Realities-of-war.mp3?rlkey=cthb9t7ki18co5pb2w3dyg1xa&st=okrjw4j8&dl=1",
        "https://www.dropbox.com/scl/fi/zf0mvqdqhhrc4vsl3ibol/societys-victim.mp3?rlkey=nd0lfzgy3bgmpxk6kcw43ncp3&st=0g6kmquk&dl=1",
        "https://www.dropbox.com/scl/fi/r74sgwf81o0u1qth18wl9/they-declare-it.mp3?rlkey=uhvnds6k24kwzpzs7xx6vhlwa&st=9z78r3kv&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
        
        
      
      ] 
      ];

      const fightwar = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          
          

        ],
        [
        "https://www.dropbox.com/scl/fi/b84h3axlaye40g0kya1iz/always-restrictions.mp3?rlkey=gl8zzhihlkfy7ug75h3mqza04&st=ps0vge2c&dl=1",
        "https://www.dropbox.com/scl/fi/uav1p1fh6a3yjorkpj33c/Fight-Back.mp3?rlkey=fis3fwnyxjl61gce4j07jf5m7&st=zyph8u1w&dl=1",
        "https://www.dropbox.com/scl/fi/i1e7tr9157c14l6a92x7r/religion-instigates.mp3?rlkey=l2zycwcovot2xugoz0048a1u1&st=hv6ocqt1&dl=1",
        "https://www.dropbox.com/scl/fi/vxw46ohbypqs2r9ri2og5/wars-no-fairytale.mp3?rlkey=qnqakkhmt1es4smp94enqknnv&st=vtiwt5p0&dl=1",
        "https://www.dropbox.com/scl/fi/bhl8d0um5u2w8rxkyusjo/you-take-part-in-creating-the-sistem.mp3?rlkey=dousd1ign2s9wa43bl10dj7hq&st=1w2bxyj1&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
        
      
      ] 
      ];

      const decontrol = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
       
        ],
        [
        "https://www.dropbox.com/scl/fi/1u4laoww3c9p1pb5dnoso/decontrol.mp3?rlkey=oe4k44ng9rduq0u40q0bc6wvu&st=dypb2xp7&dl=1",
        "https://www.dropbox.com/scl/fi/8d1j19yh9fp7ezcig9jqn/it-s-no-tv-sketch.mp3?rlkey=4cvzah94pzivmlb0ydc9dryfv&st=6tbw86w2&dl=1",
        "https://www.dropbox.com/scl/fi/hy7o7wwn5n6tz7fcnza2m/tomorrow-belong-to-us.mp3?rlkey=13b5nxtti4mw7gjutioiykd2b&st=80owugy4&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
   
      ] 
      ];

      const messerchupszombieshopping = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          
          

        ],
        [
       "https://www.dropbox.com/scl/fi/fv5eicnt7jhwscjwvv813/Cat-Mobile_spotdown.org.mp3?rlkey=y2x0urwqhiddfuo7xic2fwdb8&st=qw8dvimk&dl=1",
        "https://www.dropbox.com/scl/fi/sy2rqi9piwoa1cvvoav84/Darkness-Is-A-Teenager-s-Friend_spotdown.org.mp3?rlkey=n9gl6d1t56ehx4ibupwwctzm5&st=lsydk8vt&dl=1",
        "https://www.dropbox.com/scl/fi/y347cl52sfmll5f53rx40/Dried-Human-Head-From-Equador_spotdown.org.mp3?rlkey=vuhmpgxq1jiwqzqnoezrpggpg&st=61gp2149&dl=1",
        "https://www.dropbox.com/scl/fi/eyvb5cnf8cn8iv54y8rbj/Flash-Of-The-Night_spotdown.org.mp3?rlkey=c8ud1ygexu0ovfxd7lz35fvds&st=mtamojx0&dl=1",
        "https://www.dropbox.com/scl/fi/e9teyp15kpsii3gwnnmv4/Girls-On-The-Orbit_spotdown.org.mp3?rlkey=4g5tew7sr560atr851d9tn99c&st=qkaqf5c2&dl=1",
        "https://www.dropbox.com/scl/fi/whq2lxuydbaxz6taomiyd/Holys-Psychodeliko_spotdown.org.mp3?rlkey=x7eh1l1nkcgmgxsdqf5gm0twx&st=10qg2tg2&dl=1",
        "https://www.dropbox.com/scl/fi/rkx8r18cf9clo04jex9c3/Malvinella_spotdown.org.mp3?rlkey=rj1ssh2xxgsj15tcpz6u6vtg9&st=0lnfcflt&dl=1",
        "https://www.dropbox.com/scl/fi/9g7qxh3lps2fb2dgfl19r/Model_spotdown.org.mp3?rlkey=4vyevlzmymxvhj2sat02opjhy&st=ncmj5mfw&dl=1",
        "https://www.dropbox.com/scl/fi/19cv16sin3txtririas55/Soul-Dracula_spotdown.org.mp3?rlkey=4nsuuzqnqqevkp8z87winbyku&st=3vgsy7gu&dl=1",
        "https://www.dropbox.com/scl/fi/bwp3h1joxyiqk5eook2fk/Swamp-Cowboy_spotdown.org.mp3?rlkey=ndohh1zluoms3y7larcwjmw87&st=tsblkmva&dl=1",
        "https://www.dropbox.com/scl/fi/2fyvluw49pl1yk23afde4/Swamp-Surfing_spotdown.org.mp3?rlkey=uycrsqo38y9sfknzwt8novzzd&st=5e81s75q&dl=1",
        "https://www.dropbox.com/scl/fi/tolq7d440e1ggl26scgrm/Vincent-Price-Is-Coming-To-Russia_spotdown.org.mp3?rlkey=zjqa3y6hog11ilar6syh3l998&st=3qkfjbg0&dl=1",
        "https://www.dropbox.com/scl/fi/bqzryp1lkc06x9ejriha5/When-Knife-Thrower-Missed-His-Target_spotdown.org.mp3?rlkey=fkar7lvduhjbg5cyjagev42c9&st=4j92se6l&dl=1",
        "https://www.dropbox.com/scl/fi/9mbvu32cjnfek55d62icg/With-An-Alligator-In-Your-Hand_spotdown.org.mp3?rlkey=2kkq7o77gq2d985f21spqm6tb&st=na4bvyhg&dl=1",
        "https://www.dropbox.com/scl/fi/u4dbdj14z7t6d2czknasd/Zombie-In-A-Mini-Skirt_spotdown.org.mp3?rlkey=0b7bq3nbnvplbsgrtamdrdtxf&st=dysnygxp&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
        
      
      ] 
      ];

      const witchingwaves = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          

          
          
          
          

        ],
        [
       "https://www.dropbox.com/scl/fi/m6eexn0xwkyx6w2ys4dn1/01-Witching-Waves-Fear-Of-Falling-Down.mp3?rlkey=lq8fkrzh5wv91e7w41rmdve4o&st=55taaunp&dl=1",
        "https://www.dropbox.com/scl/fi/6fsic4sixqc8ouzpabe18/02-Witching-Waves-Cold-Out.mp3?rlkey=seaag20czyb6vumyop3pb6eds&st=hvt3d39r&dl=1",
        "https://www.dropbox.com/scl/fi/47x2lv4de2ow5ba9xiv44/03-Witching-Waves-Better-Run.mp3?rlkey=5zstmw6i0uvftjsro1bjc96lm&st=jty7au24&dl=1",
        "https://www.dropbox.com/scl/fi/cf3je6b1bgfo6k1e6w3a0/04-Witching-Waves-Counterpoint.mp3?rlkey=lae052h3mvl77sjtowhcxfhyb&st=jpjx52kg&dl=1",
        "https://www.dropbox.com/scl/fi/3gk19fpgxxumtxl2t75hk/05-Witching-Waves-Concrete.mp3?rlkey=jcfa6rnokllcvqic1nj71tbuk&st=kvgdvo50&dl=1",
        "https://www.dropbox.com/scl/fi/022ct2sft8lbpaxlsnaca/06-Witching-Waves-Creeping.mp3?rlkey=m5w8sygq5uk6q85dsbgogr46b&st=j72ojmfk&dl=1",
        "https://www.dropbox.com/scl/fi/yry7fvi8cgewtysihk5mv/07-Witching-Waves-News.mp3?rlkey=1oht4g92xlvbq2eb5uh75slwx&st=nyl09clq&dl=1",
        "https://www.dropbox.com/scl/fi/v9kg00ub3pn3gv32i7puu/08-Witching-Waves-Wait-Around.mp3?rlkey=8a8g886yhvwe4aoc6le1deymc&st=eiurjvcg&dl=1",
        "https://www.dropbox.com/scl/fi/tw0yisqa4i4lu4tmzhwai/09-Witching-Waves-Barber.mp3?rlkey=3ows0mhbyzk97jex2c65qkzga&st=svxutyxh&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
        
        
      
      ] 
      ];

      const rapfrances = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          

          
          
          
          

        ],
        [
        "https://www.dropbox.com/scl/fi/iubr4brja520ik3ymln7a/h-catombe.mp3?rlkey=w8s6gxik4j2pz8q5dpkav8zvh&st=738sbeqh&dl=1",
        "https://www.dropbox.com/scl/fi/lvomr89d2n6yzihi1u7yi/la-ballade-des-gens-qui-sont-n-s-quelque-part.mp3?rlkey=bo12rbtfl1194ags90jczi2l9&st=ticwgkz6&dl=1",
        "https://www.dropbox.com/scl/fi/tusuff5j51mz4fxj6xbp9/la-mauvaise-r-putation.mp3?rlkey=06qaxqn5r23xkhq8fxgcleux2&st=42uqs8tv&dl=1",
        "https://www.dropbox.com/scl/fi/q3gep3otfy9ma2c6o97xb/la-visite.mp3?rlkey=6vd39g5b8ygquwrgoaap57q2f&st=46vx6bhv&dl=1",
        "https://www.dropbox.com/scl/fi/79izstpwe932w5woq66uw/le-gorille.mp3?rlkey=ve5syfuhl4r1eu0b42w8tmpdh&st=kfnxqzuc&dl=1",
        "https://www.dropbox.com/scl/fi/f12fzq17wn8epawpcbsxo/le-pluriel.mp3?rlkey=y3muq1b5shb8vry6jhzfvx5l7&st=6quwi3yb&dl=1",
        "https://www.dropbox.com/scl/fi/t05t8o79gzq5j0xsmnda9/le-roi.mp3?rlkey=j47yb1ku5m4h12olznef5lcuu&st=n4wp3fli&dl=1",
        "https://www.dropbox.com/scl/fi/gvmrjmmqsa1ti0acpzln2/le-sceptique.mp3?rlkey=t0tkzt8q4v6vj73g8tb52oeq4&st=yvg1r827&dl=1",
        "https://www.dropbox.com/scl/fi/5pcv71le0padupwm86cnv/le-temps-ne-fait-rien-_-l-affaire.mp3?rlkey=rk2a256l8jypxq6k5o5o736o4&st=o4hh87w6&dl=1",
        "https://www.dropbox.com/scl/fi/ob5xvi0k5awukodrruhcn/les-patriotes.mp3?rlkey=7pwtmiv0e3nuptva9vn7njt91&st=h8xjemaa&dl=1",
        "https://www.dropbox.com/scl/fi/vxri1tcg6ciqo9zvt7ynl/quand-les-cons-sont-braves.mp3?rlkey=9hp5ak62lpmy7gh81zxxfw1c9&st=8v48f5yl&dl=1",
        "https://www.dropbox.com/scl/fi/f78nd3ebh4v7b37wt71ot/stances-_-un-cambrioleur.mp3?rlkey=m1daa74arl3ad95e42o4ebrx0&st=xa87wd1i&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
        
        
      
      ] 
      ];

      const insomniomaqueta = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

        ],
        [
        "https://www.dropbox.com/scl/fi/xyn8ykjbgaanu91orto0j/01-insomnio-i_don-t_want.mp3.mp3?rlkey=6wf0eh6k5c1js002qzr01oj8y&st=qb9hq51k&dl=1",
        "https://www.dropbox.com/scl/fi/jzs9a79y24n5txqe1pbk7/02-insomnio-in_the_city.mp3.mp3?rlkey=j1v4773rc7wfs27wu0nqt1itg&st=2u59l1no&dl=1",
        "https://www.dropbox.com/scl/fi/yosm6e9wqzld6xzj667st/03-insomnio-alone_in_the_crowd.mp3.mp3?rlkey=bbtqle9h4v0l11n3m181d2qjl&st=qdyefm0b&dl=1",
        "https://www.dropbox.com/scl/fi/vhgcnzwwow64a5zpzc46x/04-insomnio-quick_wayout.mp3.mp3?rlkey=timthrjucz10zvdg9gr8ogobi&st=42349bju&dl=1",
        "https://www.dropbox.com/scl/fi/4jjyqplvmfrgohuvjqwos/05-insomnio-lifetime.mp3.mp3?rlkey=v960tj944mdma9m2aewdgd9sy&st=6lmu6xio&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",


      ] 
      ];
      
      const EVAII = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          

        ],
        [
        "https://www.dropbox.com/scl/fi/4mnfa3w19lo4c4ahew3o9/E.V.A-II-01-EL-ORO.mp3?rlkey=knfq93ta1r6o9rt0y69pglfzm&st=e35h5uym&dl=1",
        "https://www.dropbox.com/scl/fi/yq8gppvusyoklniqtc9em/E.V.A-II-02-EL-FUEGO.mp3?rlkey=lmbo5z9sphvv4cj4vtfuhcbv2&st=hm6limad&dl=1",
        "https://www.dropbox.com/scl/fi/d7y2jyr5prsyqkxhoaavr/E.V.A-II-03-LA-LUNA.mp3?rlkey=s57v2pef2wz6y99vjmx8nmijl&st=5awrdj99&dl=1",
        "https://www.dropbox.com/scl/fi/0yi70ml96ctnhinvxsoj1/E.V.A-II-04-LA-MUERTE.mp3?rlkey=sxltlcfog17anay3uwfi1ax2m&st=rjhyrv74&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        


      ] 
      ];
      
      const fourskinsthegood = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          

        ],
        [
        "https://www.dropbox.com/scl/fi/68rvj9a3vvm6mwm5qcrv2/1984-Live_spotdown.org.mp3?rlkey=wzx58x7k711bxlqmkysf56470&st=30qwcc28&dl=1",
        "https://www.dropbox.com/scl/fi/9oqa0k2fn99ebzpxqf0zn/A.C.A.B.-Live_spotdown.org.mp3?rlkey=70xtg2vrwzof10p6wp05tnaxi&st=ko4wkl4o&dl=1",
        "https://www.dropbox.com/scl/fi/91pnz4lydt488ukr7w9ni/Bread-or-Blood-Live-at-Alaska-Studios_spotdown.org.mp3?rlkey=cpn4kphvbiu1djcfcibmugxhv&st=pbzz1twy&dl=1",
        "https://www.dropbox.com/scl/fi/a8ejq4lun57shx19bhhl5/Chaos-Live_spotdown.org.mp3?rlkey=xuynfhwbf6954ry9ss2kejia7&st=k9xyemho&dl=1",
        "https://www.dropbox.com/scl/fi/xs0ul81zgwh9j2glqrdk0/Evil-Live_spotdown.org.mp3?rlkey=gw8kgcda55lvp8digdhiivuj9&st=u6rl8tls&dl=1",
        "https://www.dropbox.com/scl/fi/07sb6mhd2hxlbul2cj81a/Get-out-of-My-Life-Bonus-Track_spotdown.org.mp3?rlkey=e943dijbyegj0hellhnbvmm13&st=o2ayy8h3&dl=1",
        "https://www.dropbox.com/scl/fi/0lks7xjtbwp0gpudp1xdm/I-Don-t-Wanna-Die-Live_spotdown.org.mp3?rlkey=ejuwthfamp8f3toedngbdluru&st=cr6jcn31&dl=1",
        "https://www.dropbox.com/scl/fi/vnkk4job0406sg1htu4wo/Jack-the-Lad_spotdown.org.mp3?rlkey=8i1nquajtntsuj3r2q82n3g10&st=1qfk09cr&dl=1",
        "https://www.dropbox.com/scl/fi/fkm606vi2dva081gg3q1h/Jealousy_spotdown.org.mp3?rlkey=8ypd7gacpz2s412f19gcnyt7z&st=l8p0yqa0&dl=1",
        "https://www.dropbox.com/scl/fi/jxt17lcrq6dbdx2bp1zq4/Justice_spotdown.org.mp3?rlkey=g893figygfg6xbau7258lyq70&st=sqjcvc9u&dl=1",
        "https://www.dropbox.com/scl/fi/77z9ie0djm2wiaxmlcqx0/Low-Life-Bonus-Track_spotdown.org.mp3?rlkey=0r9g9f2sphz4j0agmdcvrfo1q&st=thn37vs1&dl=1",
        "https://www.dropbox.com/scl/fi/mp59w7aseiw0z2uk9qhxa/Manifesto_spotdown.org.mp3?rlkey=ms4j2043jfxxmgtolt7f3yc60&st=lx1svkl1&dl=1",
        "https://www.dropbox.com/scl/fi/zfeq7fqe0yi68ew97ke97/Norman-Bonus-Track_spotdown.org.mp3?rlkey=o5s95rcu0fd24gk8sueov7enp&st=w64azerr&dl=1",
        "https://www.dropbox.com/scl/fi/hh8dcubeikrcx3c2mm32y/One-Law-for-Them_spotdown.org.mp3?rlkey=y8vbztgwhn9b8lw9uoi6ef60p&st=0dmioyvw&dl=1",
        "https://www.dropbox.com/scl/fi/wxqeio2do5bmgzj5lr9bg/Plastic-Gangster_spotdown.org.mp3?rlkey=cv6jihvhw6antwbjn3932m5pr&st=ppro81aa&dl=1",
        "https://www.dropbox.com/scl/fi/war6myw5y4l55x1x1te32/Remembrance-Day_spotdown.org.mp3?rlkey=ic3vqk47ehwjx5fm43iztu4s2&st=w1l11o9x&dl=1",
        "https://www.dropbox.com/scl/fi/i8wncf2lsi3fd7c8bjlr7/Seems-to-Me-Bonus-Track_spotdown.org.mp3?rlkey=6vd52890beeae8rji69974yli&st=3n8b50fk&dl=1",
        "https://www.dropbox.com/scl/fi/5dcsteaf3dexyqh2vwnno/Sorry-Live_spotdown.org.mp3?rlkey=ulwp948df4znieng9ra8n15o4&st=dxs1dakm&dl=1",
        "https://www.dropbox.com/scl/fi/09yio0x6yjo6y83njcvr3/Wonderful-World-Live_spotdown.org.mp3?rlkey=q6wldpjms7mvta9s235ozb59t&st=lmctr8z0&dl=1",
        "https://www.dropbox.com/scl/fi/9iqsc9zerxzhur0mlqplj/Yesterday-s-Heroes_spotdown.org.mp3?rlkey=x82ytytq2eria7redl0veejiz&st=54flsnmo&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        


      ] 
      ];

      const inthecardsMeteors = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",  

        ],
        [
         "https://www.dropbox.com/scl/fi/mnq9oeqkkejpcokal9whv/In-The-Cards_spotdown.org.mp3?rlkey=jybd2rmijaum9ywylodl7fgy7&st=fcix8ya2&dl=1",
        "https://www.dropbox.com/scl/fi/qp6vqds826yref1b2zp0p/Attack-Of-The-Zorch-Men_spotdown.org.mp3?rlkey=8djz5jc2chw0heay6ofgdvck0&st=29qli1ac&dl=1",
        "https://www.dropbox.com/scl/fi/01jnxqo6sxaieabvs2vsv/Death-Dance_spotdown.org.mp3?rlkey=xiytndb8q089o4ac2kj7dpkj7&st=a0h3h6b4&dl=1",
        "https://www.dropbox.com/scl/fi/mxtkux090kb85jxz11hv1/Earwigs-In-My-Brain_spotdown.org.mp3?rlkey=wpjwbhwumekt8rv7yovep7y79&st=ir398qwi&dl=1",
        "https://www.dropbox.com/scl/fi/cyg4von5tvn8ig72iorwh/Get-Off-My-Cloud_spotdown.org.mp3?rlkey=xhkyx3pue4h33ajxi7n6tzyd0&st=tuklcucz&dl=1",
        "https://www.dropbox.com/scl/fi/6v5xhxa2ssxwmqncfwo19/In-Heaven_spotdown.org.mp3?rlkey=baxuntdl0xyihoftw1mq8ralw&st=mbivvwqz&dl=1",
        "https://www.dropbox.com/scl/fi/v6jvsrmtrhukhtq1x6ad8/Into-The-Darkness_spotdown.org.mp3?rlkey=fejeqjroi366ae2l1vdqmi4b9&st=c4w1cut9&dl=1",
        "https://www.dropbox.com/scl/fi/8egfarjhg97m4va9u7dxt/Love-You-To-Death_spotdown.org.mp3?rlkey=hbf6exdm4sgudiubyubn9rpm8&st=39cawiup&dl=1",
        "https://www.dropbox.com/scl/fi/0k7s357vftifb43klzdxv/Maniac_spotdown.org.mp3?rlkey=68trd96x0lh86xznqsi2vbzw5&st=yfurssxc&dl=1",
        "https://www.dropbox.com/scl/fi/p1dmi3lr9u5p2pwej67td/Psycho-For-Your-Love_spotdown.org.mp3?rlkey=2ulguyrats6rxlxjp51graiii&st=j2kmwai7&dl=1",
        "https://www.dropbox.com/scl/fi/hgtk91yvend1teovyodsh/Rockabilly-Psycosis_spotdown.org.mp3?rlkey=q28hj2wvafh3p0jyuhuv4g7ub&st=wyy7hl0l&dl=1",
        "https://www.dropbox.com/scl/fi/p7cyofkhcm9v65d80evxd/Shout-So-Loud_spotdown.org.mp3?rlkey=mriv0w0vdj6vmor65cqhnmjvt&st=tvjw4zc2&dl=1",
        "https://www.dropbox.com/scl/fi/9kvaeyexag0tpd0g98uwk/Teenagers-From-Outer-Space_spotdown.org.mp3?rlkey=7pa99ra1aa357o44hu7en8lt4&st=4ynd7vz9&dl=1",
        "https://www.dropbox.com/scl/fi/tjqh9ogkm30ruwzgjj57z/The-Crazed_spotdown.org.mp3?rlkey=a2fog7o533k8qq3a2f0lr6u3o&st=86z8fx0j&dl=1",
        "https://www.dropbox.com/scl/fi/flbg60tojq1jd10yxmx71/The-Room_spotdown.org.mp3?rlkey=yn6xfvketmgjzgvhzmcmyz9eh&st=6pgitvk4&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

      ] 
      ];

      const joydivisionunkonown = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          

        ],
        [
        "https://www.dropbox.com/scl/fi/3k3xj1f0z7ztxpyd7ax71/Candidate-2019-Digital-Master_spotdown.org.mp3?rlkey=csapfz9ez8br4djoaol3di31s&st=lad35ccp&dl=1",
        "https://www.dropbox.com/scl/fi/emggeusvzjq4hhsfwj7o3/Day-of-the-Lords-2019-Digital-Master_spotdown.org.mp3?rlkey=dhrdwefp88b7q1h8juuzoh03f&st=xe3zy2jl&dl=1",
        "https://www.dropbox.com/scl/fi/locfdyyq1cfmgrdln1p6c/Disorder-2019-Digital-Master_spotdown.org.mp3?rlkey=bhp50rfyoz3yixu8qbao5lkgg&st=x8k254cb&dl=1",
        "https://www.dropbox.com/scl/fi/160c69qg6y47enli1n5da/I-Remember-Nothing-2019-Digital-Master_spotdown.org.mp3?rlkey=hhnyjikdbxf3uon7l24aqrtme&st=mzu3pt77&dl=1",
        "https://www.dropbox.com/scl/fi/bdfc4hfmoyvuv1m8wxtm6/Insight-2019-Digital-Master_spotdown.org.mp3?rlkey=68uutix47s9pnfbx6r46k06dm&st=ujx3fcve&dl=1",
        "https://www.dropbox.com/scl/fi/1cpmiqzau12vh9in9xpkg/Interzone-2019-Digital-Master_spotdown.org.mp3?rlkey=o0qvr4re6r10fmnn95qu60n7r&st=a1h9mawc&dl=1",
        "https://www.dropbox.com/scl/fi/whz02nmo4lqtiwhgwvrhi/New-Dawn-Fades-2019-Digital-Master_spotdown.org.mp3?rlkey=goq6h5aozz96w61fovyrvaf9o&st=dsd6qy2w&dl=1",
        "https://www.dropbox.com/scl/fi/cpmsbsvjac9eav4zkomlb/Shadowplay-2019-Digital-Master_spotdown.org.mp3?rlkey=o4m2hikeiw39h8c86tmpp6faw&st=fcmy7ux8&dl=1",
        "https://www.dropbox.com/scl/fi/2p6n1l5rhh170qk6k17bd/She-s-Lost-Control-2019-Digital-Master_spotdown.org.mp3?rlkey=hhh1rpfe0uzdl54o77vzxoo0m&st=d8osr13x&dl=1",
        "https://www.dropbox.com/scl/fi/fydsd0tsq3f7avtkx7ec1/Wilderness-2019-Digital-Master_spotdown.org.mp3?rlkey=7tal2qivxr2ndqfvldp4o8aux&st=3lm4eybz&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        

      ] 
      ];

      const doverdevilcometome = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          

        ],
        [
        "https://www.dropbox.com/scl/fi/0s64ezh5aihwtar1l9622/01-Dover-Devil-came-to-me.mp3?rlkey=fr82pjeed627tunuctqs7rczb&st=ne74n75w&dl=1",
        "https://www.dropbox.com/scl/fi/5nvto8yaval9u2wix5zwk/02-Dover-Loli-Jackson.mp3?rlkey=vyele83u9hs7bh3l1207top97&st=v4sf0qdh&dl=1",
        "https://www.dropbox.com/scl/fi/hh0l6n01yyh2q9nkfjvw8/03-Dover-Serenade.mp3?rlkey=7rzojigo90c7it4wyjl2z2pb5&st=stm0n6re&dl=1",
        "https://www.dropbox.com/scl/fi/v4n9l97bdklopdihff7bx/04-Dover-Winter-Song.mp3?rlkey=4v8vng5w7ki67rrfa38nkvmzp&st=de90mwhu&dl=1",
        "https://www.dropbox.com/scl/fi/3tof56hhajexg1cvderib/05-Dover-La-monja-medalla.mp3?rlkey=tvgxelsfdd1lezvf1nwjmwcvc&st=5ttsmd3t&dl=1",
        "https://www.dropbox.com/scl/fi/dpm0sihmhz8p75qg3tl0e/06-Dover-Spectrum.mp3?rlkey=f21ouipz4vtk63ozjdfjznpba&st=q11purik&dl=1",
        "https://www.dropbox.com/scl/fi/w9rklmluq6qo1nntk06pv/07-Dover-Rain-of-the-times.mp3?rlkey=bbgs57eqscsi0rwfiiy0pad4f&st=jf2qw2x0&dl=1",
        "https://www.dropbox.com/scl/fi/u52ien8y3rcz729pkxuqa/08-Dover-Pangea.mp3?rlkey=5pmdml0cdpae0xk4jlau64np1&st=k374gaox&dl=1",
        "https://www.dropbox.com/scl/fi/auz7bichz983ciddxpi0b/09-Dover-Push.mp3?rlkey=j4yr87lw7nfp228rxcanz14v4&st=8p8t77gm&dl=1",
        "https://www.dropbox.com/scl/fi/lgrqghifpi6e5oskr6ct0/10-Dover-Judas.mp3?rlkey=xaoj72mw77vzq7smha7ul2fn6&st=r4iwxhxw&dl=1",
        "https://www.dropbox.com/scl/fi/g9wn7dpghwncj1id968xp/11-Dover-Nightmare.mp3?rlkey=hzlamg14w5guyjg9oq5vi3z76&st=50tke203&dl=1",
        "https://www.dropbox.com/scl/fi/rdbj255nkbycaadjc3r5r/12-Dover-Sick-girl.mp3?rlkey=wmevmlb2zldl77jqq6kobhfho&st=5ou6g15q&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        

      ] 
      ];

      const crimewaves = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Blue",
          

          

        ],
        [
        "https://www.dropbox.com/scl/fi/osvilxun60y8euo167b67/01-Crime-Waves-Paranoid-Eyes.mp3?rlkey=b1wq0lia0n7du0l09vy6106i4&st=lgxkcf1l&dl=1",
        "https://www.dropbox.com/scl/fi/axgs9adjw3kug8seh7mo1/02-Crime-Waves-You-Can-t-Take-Away-My-Brain.mp3?rlkey=p69nxgsw6o9kycwrybyqipurq&st=4m1z0apm&dl=1",
        "https://www.dropbox.com/scl/fi/3yp705l3lfvqdetlch256/03-Crime-Waves-Head-On-Fire.mp3?rlkey=k2f705cthmi3urg52uh9p42xv&st=k4lepo1z&dl=1",
        "https://www.dropbox.com/scl/fi/knqtuc66dbwe2u8jnmj89/04-Crime-Waves-It-s-All-Lost.mp3?rlkey=xm034ho5map3y4o5aglo2jl36&st=nuxl8dwu&dl=1",
        "https://www.dropbox.com/scl/fi/l6epnahi8ndf8b9yck03f/05-Crime-Waves-Endless-Void.mp3?rlkey=z7vgi732a701skycdn4tbznwi&st=35t439l1&dl=1",
        "https://www.dropbox.com/scl/fi/oym4gpkkg5078ia4rmdyb/06-Crime-Waves-Nervous-Wreck.mp3?rlkey=dyioog0rkdmu5dbh7qadbd3q9&st=kzclvntw&dl=1",
        "https://www.dropbox.com/scl/fi/ev55vozw1k2cmkmi8gy43/07-Crime-Waves-Boy-Can-I-Dance-Good.mp3?rlkey=sa4p4gd267f27sxkxzgt898f5&st=kyh723p5&dl=1",
        "https://www.dropbox.com/scl/fi/ty59regyan3m06nxpdcnv/08-Crime-Waves-No-Reason-2-Live.mp3?rlkey=5lcmw70xluqr63h961oa6fhjp&st=58udhbq3&dl=1",
        "https://www.dropbox.com/scl/fi/8t2ov76ribp40dnuozlda/09-Crime-Waves-Stay-Away-From-Me.mp3?rlkey=euwj2knu812ea8uh40492kzpb&st=hstrtj3h&dl=1",
        "https://www.dropbox.com/scl/fi/2y2a4nybk4c2v1qls6d9o/10-Crime-Waves-Going-Down.mp3?rlkey=8ryfvfx8psqml3fxyl4fbxspu&st=xw72sy5j&dl=1",
        "https://www.dropbox.com/scl/fi/fiixeklowkwy7xg38dcv1/11-Crime-Waves-I-Wanna-Be-Dead.mp3?rlkey=0wmghlsg8egrig0jf7308v6r7&st=5mlc2w21&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        

      ] 
      ];

      const deadmooninthegraveyard = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

        ],
        [
        "https://www.dropbox.com/scl/fi/fbiziqcz7bvbl6a08nc0x/01-Dead-Moon-Graveyard.mp3?rlkey=ww9s655xcsu90osgx4ymvkqt7&st=yimttips&dl=1",
        "https://www.dropbox.com/scl/fi/kubpysu50l0uj6xq9yhgq/02-Dead-Moon-Out-On-A-Wire.mp3?rlkey=jbcz9xby97i0y78po7jrceb0g&st=qrium2x2&dl=1",
        "https://www.dropbox.com/scl/fi/a1kagb5lxu6g4k3luba4u/03-Dead-Moon-Can-t-Help-Falling-in-Love.mp3?rlkey=zv4qiikbs5iceac2mweog36ai&st=osk3cvd3&dl=1",
        "https://www.dropbox.com/scl/fi/c3l3bzyquzf6zq1vxv23o/04-Dead-Moon-Parchment-Farm.mp3?rlkey=nil6ag1szb5swgngv0cm1pqqh&st=olc3i5k5&dl=1",
        "https://www.dropbox.com/scl/fi/nrjd5h5wodbp4kh0el7jm/05-Dead-Moon-Dead-in-the-Saddle.mp3?rlkey=tk96yg3orxjmjab3h2af5529i&st=om06g194&dl=1",
        "https://www.dropbox.com/scl/fi/tbosy4cxzz02dgfj19mbv/06-Dead-Moon-Hey-Joe.mp3?rlkey=p9u8e1x9re3202grh79of1qvw&st=0ilgggfz&dl=1",
        "https://www.dropbox.com/scl/fi/8sqqs4qdp66zyhlxdyqrf/07-Dead-Moon-Don-t-Burn-the-Fires.mp3?rlkey=xfhqthmm4mrxitpb74bdxxubk&st=qazzh6rp&dl=1",
        "https://www.dropbox.com/scl/fi/jvkqkpg98c75f9iqmw9zz/08-Dead-Moon-Where-Did-I-Go-Wrong.mp3?rlkey=5clliqm2yp8lz7omyrllfoqmu&st=uhkhjxyi&dl=1",
        "https://www.dropbox.com/scl/fi/lfxf6u6kob8em94lyiyuk/09-Dead-Moon-Remember-Me.mp3?rlkey=a4q4himk7t16pekspubttlsk0&st=cux3urte&dl=1",
        "https://www.dropbox.com/scl/fi/h82yvbqmz0bmojh8a4zr9/10-Dead-Moon-I-Hate-the-Blues.mp3?rlkey=4vgma7fhz6m2nm4mef40re1c9&st=54pue8bz&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

      ] 
      ];

      const postregiment = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

        ],
        [
        "https://www.dropbox.com/scl/fi/ok8010g2cx1kxko8witbr/01-POST-REGIMENT-Ha-as.mp3?rlkey=if9aewvpubtrvcqgfbkcnr5zs&st=uwtqlahk&dl=1",
        "https://www.dropbox.com/scl/fi/tbobytxyywlcovmy0cxn2/02-POST-REGIMENT-Czarz-y.mp3?rlkey=ez1q7z89l7jjzuxv51x1k2uc5&st=iq1meg1p&dl=1",
        "https://www.dropbox.com/scl/fi/bnw1nqhhxbjlw3ra9n3uv/03-POST-REGIMENT-Znaczy-wiesz.mp3?rlkey=62arzvmq3h1rf3wn6zyui0xxc&st=7s9w1w44&dl=1",
        "https://www.dropbox.com/scl/fi/r6bubldfrxrznptdx2ziw/04-POST-REGIMENT-Religia.mp3?rlkey=tvmxtqq6x53fdpkjj4luisie3&st=zrxxezeu&dl=1",
        "https://www.dropbox.com/scl/fi/fjvragrsqt4jinnoxds4r/05-POST-REGIMENT-Wycieczka-na-pustynie.mp3?rlkey=h8zebqqeyqf026sx7q1wnafzi&st=xjisg7nw&dl=1",
        "https://www.dropbox.com/scl/fi/t4zl03vyv1x8yu24rs4ag/06-POST-REGIMENT-Numer.mp3?rlkey=30f0mciyhhu9b8xb2d237rizd&st=5als08s3&dl=1",
        "https://www.dropbox.com/scl/fi/eino97ek4s3gm11e4ac2k/07-POST-REGIMENT-Nowy-dzie.mp3?rlkey=hvhggnmariao1u5rt9w6sjdzb&st=p488goxq&dl=1",
        "https://www.dropbox.com/scl/fi/fnam9cn98nz4w0ldpwpzn/08-POST-REGIMENT-Mrok.mp3?rlkey=8bl7dby56x1e4pwbvh0ztd3xi&st=i6owms0g&dl=1",
        "https://www.dropbox.com/scl/fi/0bpgvlmqnsboykrx0xf12/09-POST-REGIMENT-Post.mp3?rlkey=jfnwyzcfpxypdc4wuxdj9icwa&st=f02hktvu&dl=1",
        "https://www.dropbox.com/scl/fi/5e980l1hyysh8hu0m3lop/10-POST-REGIMENT-Jak-dobrze.mp3?rlkey=qxo8nf9k8uuzdwluj1rnal83t&st=fql5ego0&dl=1",
        "https://www.dropbox.com/scl/fi/x12au2zzpj19iro5ticey/11-POST-REGIMENT-Kolory.mp3?rlkey=nzwnfrf7bb1adwltbk5s2ezcp&st=q1yfrn14&dl=1",
        "https://www.dropbox.com/scl/fi/97kcxg731l64ycuyghusr/12-POST-REGIMENT-Sk-ra.mp3?rlkey=q4p7sltrq0xoqb7btqaw4evse&st=g8641fj4&dl=1",
        "https://www.dropbox.com/scl/fi/6tegr84i6v7uw38ljpg1p/13-POST-REGIMENT-Wstyd.mp3?rlkey=upvqmg85pgtfggfvcyesn6kdb&st=cwee66de&dl=1",
        "https://www.dropbox.com/scl/fi/ksrdynx2r0933ymswdusm/14-POST-REGIMENT-S-owa-o.mp3?rlkey=4ym58btbt7aj26187susqrv9n&st=segwtuhn&dl=1",
        "https://www.dropbox.com/scl/fi/tl9yk3z48i3wu65l3kkry/15-POST-REGIMENT-Anio.mp3?rlkey=ab4bkr73mk5mvry8ta22zkinf&st=grwsynfm&dl=1",
        "https://www.dropbox.com/scl/fi/b3th0v8hkshkauhr69l3a/16-POST-REGIMENT-Ostatni-raz.mp3?rlkey=48us4nwiwihpt4syyl904dphj&st=y4ibwxc2&dl=1",
        "https://www.dropbox.com/scl/fi/ya3q886wjucmvyg3rtu5d/17-POST-REGIMENT-Farru-to-dla-Ciebie.mp3?rlkey=x6238e6m8yhvv2iy714vdc9ar&st=sgmpnedo&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

      ] 
      ];

      const HobbiesfürdensozialenAbstiegbyTeamScheisse = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          

        ],
        [
        "https://www.dropbox.com/scl/fi/z8kq4zjgiw40zkzdx118j/01-Team-Scheisse-Wen_.mp3?rlkey=o66uecpa7cf6dlkihrhqhduoo&st=62hvoy53&dl=1",
        "https://www.dropbox.com/scl/fi/tjpszoh9uq3law5ax4v35/02-Team-Scheisse-Karstadtdetektiv.mp3?rlkey=rjjg5b3ss740a4diltvqlmom9&st=7a0k09si&dl=1",
        "https://www.dropbox.com/scl/fi/noh64rj4bu70gqcbz8g0m/03-Team-Scheisse-Komm-ran.mp3?rlkey=g6c4s3p5ghqpm1s7zqqnupq9f&st=ue48zy63&dl=1",
        "https://www.dropbox.com/scl/fi/no43xine16n32r7kltkl5/04-Team-Scheisse-Tag-im-Park.mp3?rlkey=7ddl8a5t3hob0kvgweevil4y9&st=z080gba2&dl=1",
        "https://www.dropbox.com/scl/fi/lbhesa8nif0my60m6evv1/05-Team-Scheisse-Putzkraft.mp3?rlkey=ipbkgncuim0lszyan8pwwp04h&st=opjep6vw&dl=1",
        "https://www.dropbox.com/scl/fi/gf747gl7978kokm8z2cau/06-Team-Scheisse-Strull.mp3?rlkey=7zjz0cec0l67obzhbgvnn2nwh&st=pf31r92t&dl=1",
        "https://www.dropbox.com/scl/fi/sbhscdnfb1kuraoqhsdbl/07-Team-Scheisse-Hund.mp3?rlkey=ufgwar1t7pz6axoohueq2ic77&st=ot9m6gz1&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
      ] 
      ];

       const alohaonmars = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Cross Me Out",
          

        ],
        [
        "https://www.dropbox.com/scl/fi/0f9gfvn58sttoujx1l53w/01-Aloha-Haole-Summer-On-Mars.mp3?rlkey=eff6etavms6twpzl6zheskhc8&st=2gfsp7pp&dl=1",
        "https://www.dropbox.com/scl/fi/xft6xrazh2bhbxxwp4njx/02-Aloha-Haole-Sharknauts.mp3?rlkey=c7uxe9e7eyg9s8a1aca78bhz1&st=giik8nrp&dl=1",
        "https://www.dropbox.com/scl/fi/6l7nbqy8mkollu6lveir7/03-Aloha-Haole-Circle-Pit-in-the-Rings-of-Saturn.mp3?rlkey=z5twpp7fm2lrl2deianyyj9wl&st=jn807mf8&dl=1",
        "https://www.dropbox.com/scl/fi/thrg07hcwdh90gsmr83r0/04-Aloha-Haole-Humans-Not-Live.mp3?rlkey=ivcu7ewdx0fkylncl6x0cbmgs&st=3qsighgx&dl=1",
        "https://www.dropbox.com/scl/fi/znrkghlu7e5djemsnwek3/05-Aloha-Haole-Aloha-Borealis.mp3?rlkey=yt6zyk1scao0vjt7t2udd7kvy&st=4tdukkjr&dl=1",
        "https://www.dropbox.com/scl/fi/yk2ypg33o28k0a8h1yoth/06-Aloha-Haole-Melting-Mind.mp3?rlkey=718mdkbujwojwm4ezpieptfwx&st=5pelv39n&dl=1",
        "https://www.dropbox.com/scl/fi/63np630dhl5gieh7mqnv0/07-Aloha-Haole-Monster-Sun.mp3?rlkey=0vblw4waanb5gqwyxmhz6b7o1&st=4nuq3hw3&dl=1",
        "https://www.dropbox.com/scl/fi/vac2itvq3zbthg8iekirl/08-Aloha-Haole-Hauzen-Flauzen-Back-to-the-Moon.mp3?rlkey=sgz18wdgwpkwvntnba1z4xv9u&st=cuey4blb&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
      ] 
      ];

       const lhdsummerisover = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          

        ],
        [
        "https://www.dropbox.com/scl/fi/04q88014e3thk5b6gt7jc/01-LHD-Badija.mp3?rlkey=rcrpbvzcot3i19hwxmw0dxd87&st=upwwmq9k&dl=1",
        "https://www.dropbox.com/scl/fi/r8b5msj2ur7cbkcx3c52e/02-LHD-H-Disease.mp3?rlkey=8ikmfancg806fwtchlkrdfo1k&st=id99yfmf&dl=1",
        "https://www.dropbox.com/scl/fi/6slz7or0lhjgfy1xg9z9g/03-LHD-Someone-s-Coming.mp3?rlkey=2nwxthjpzo0rr1mpz39fpjka9&st=ei12dw68&dl=1",
        "https://www.dropbox.com/scl/fi/32jkwyf3a7o35ry5ak7gq/04-LHD-Summer-Ride.mp3?rlkey=fx408px7p8b4d0hrauwpx420g&st=368gbxpf&dl=1",
        "https://www.dropbox.com/scl/fi/6gi2lhhkagmlax2ha03t0/05-LHD-South-of-the-Border.mp3?rlkey=lm82ktxpr20xoqwcsolf7t4xh&st=xzgpuysu&dl=1",
        "https://www.dropbox.com/scl/fi/dgelfry6pf6toizt8glqh/06-LHD-Buzz.mp3?rlkey=i1s5qqlvjmmzwb9ydu1f4grk6&st=057y1pqi&dl=1",
        "https://www.dropbox.com/scl/fi/zy6zv4v6gan0gx1pcbbzx/07-LHD-Macondo.mp3?rlkey=5bbdvnr8h9yews7z8nq1d6cl1&st=x3x97ppp&dl=1",
        "https://www.dropbox.com/scl/fi/aa22qym4sw9o8bzilusgr/08-LHD-The-River-Forgets.mp3?rlkey=39y3dge05it8aa63jabxfrie2&st=xkorebtz&dl=1",
        "https://www.dropbox.com/scl/fi/jsl3hbsj0kxcskawb2xzq/09-LHD-Frank-s-Legacy.mp3?rlkey=ykc6vm4g1adkyup6v1rjdbqd2&st=xndqps61&dl=1",
        "https://www.dropbox.com/scl/fi/6v4k7p3ujihy35gz9ni0a/10-LHD-Heidi-Laika-Following-the-Moon.mp3?rlkey=xuo1ixsqvxklwp4yb46tt335s&st=adpndz9a&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        
        
        
      ] 
      ];

       const cinderwell = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
         
        ],
        [
         "https://www.dropbox.com/scl/fi/4ma42nazdersafu2akvtb/01-Cinder-Well-While-the-Womb-Screams-Silently.mp3?rlkey=x9z1u3fk42q239li6muumnwpd&st=4ekbhzp8&dl=1",
        "https://www.dropbox.com/scl/fi/iszx83uuzda0z8wg2ai6d/02-Cinder-Well-Beyond-the-Pale.mp3?rlkey=3dmdu2ho1w8f3lvpoj3uegi4u&st=975hpjjp&dl=1",
        "https://www.dropbox.com/scl/fi/8sgzhofz4152s7tlp2m4x/03-Cinder-Well-Ashes.mp3?rlkey=6x86egs1shuprrv6ajnbiriqw&st=5mnlospn&dl=1",
        "https://www.dropbox.com/scl/fi/yxwoswoehnj3w1zc4im6a/04-Cinder-Well-Of-Nettles-and-Roses.mp3?rlkey=rvhmbfs7oys5jphi8o7p1w0rl&st=x6wvus75&dl=1",
        "https://www.dropbox.com/scl/fi/hpq9vtak538rs7gigbdd1/05-Cinder-Well-Signals.mp3?rlkey=8n21abzfon9aqzu4gt51awrcz&st=rraax3d2&dl=1",
        "https://www.dropbox.com/scl/fi/udviwpcmw9cwp9o4gsydv/06-Cinder-Well-The-Color-of-Earth.mp3?rlkey=6zroi20kfqcdr0s8xlulznr21&st=k9g6qjk5&dl=1",
        "https://www.dropbox.com/scl/fi/jpci6rziokkxly8xtz2pd/07-Cinder-Well-August.mp3?rlkey=uq8m6978ff1vglj9cvjpgzydm&st=6xpgwkpz&dl=1",
        "https://www.dropbox.com/scl/fi/zgsvlhdz6ddauhn3q0kb6/08-Cinder-Well-Shadows-of-Leaves-on-Red-Brick.mp3?rlkey=bcpieqyg1czehnqth5ybg02xo&st=ms4hp2av&dl=1",

        "https://www.dropbox.com/scl/fi/s92od3k0d8430iy21bpxx/01-Cinder-Well-The-Wise-Man-s-Song-Original-Theme-from-Small-Prophets.mp3?rlkey=gz297k1ftw5f3tgeqzpxwa6ge&st=x1ng6i2r&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
      ] 
      ];

       const peteseeger = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Blue",

        ],
        [
         "https://www.dropbox.com/scl/fi/30nqlnxno16i3pgmv7b3e/101-Pete-Seeger-If-I-Had-a-Hammer-Hammer-Song.mp3?rlkey=an4q0znw7mfp8ub51fwkv7fll&st=fash369s&dl=1",
        "https://www.dropbox.com/scl/fi/8cvwl5tin4hszsxzjj28r/102-Pete-Seeger-Banks-of-Marble.mp3?rlkey=3j1az2fksckibh1m7uj7t2iir&st=ch0jkm17&dl=1",
        "https://www.dropbox.com/scl/fi/02eoatnnuq7t84z59xfcy/103-Pete-Seeger-Which-Side-are-You-On_.mp3?rlkey=lma4fm54xhlf800iw9hjpn01d&st=z96dm2vc&dl=1",
        "https://www.dropbox.com/scl/fi/gw4edz999da547muq7fin/104-Pete-Seeger-Casey-Jones-The-Union-Scab.mp3?rlkey=xulmxtp7phkke86c2hjgn64hb&st=x299qqz5&dl=1",
        "https://www.dropbox.com/scl/fi/vwbfp8scijg1u1r06616f/105-Pete-Seeger-Talking-Union.mp3?rlkey=dpu4tgf7rrqws524ooscepfmd&st=t5llf5kc&dl=1",
        "https://www.dropbox.com/scl/fi/ofb1hk2zyvdlc3t0h0aqe/106-Pete-Seeger-Joe-Hill.mp3?rlkey=jqr5qpwlq3iyaxupda2zktu6a&st=0jjo7on6&dl=1",
        "https://www.dropbox.com/scl/fi/0hm6ndpv2uct85xdvwgw6/107-Pete-Seeger-Union-Maid.mp3?rlkey=cpw1021iz5vts0ts1r7fn40do&st=ppkw4p2n&dl=1",
        "https://www.dropbox.com/scl/fi/f9cnqmfzj1fnzhgay5pga/108-Pete-Seeger-Step-by-Step.mp3?rlkey=h5xp2pmwy6ahxp6q5t6or80q0&st=hj2gioox&dl=1",
        "https://www.dropbox.com/scl/fi/090o6u27bxct26byp3v93/109-Pete-Seeger-Solidarity-Forever.mp3?rlkey=wz20qk583ku8gbouopjp0kgco&st=9c9uqxqt&dl=1",
        "https://www.dropbox.com/scl/fi/tyzog4slb7zqh4qj6axi3/110-Pete-Seeger-Where-Have-All-the-Flowers-Gone_.mp3?rlkey=96i1imm19o8cvlv3btfnu9zzx&st=zc3vxi0u&dl=1",
        "https://www.dropbox.com/scl/fi/6h9mbrgt4roqz672dzqqs/111-Pete-Seeger-Talking-Atom-Old-Man-Atom.mp3?rlkey=sr8wy9pftnm37spaha2xxb8o8&st=peoe4uvr&dl=1",
        "https://www.dropbox.com/scl/fi/yo1co8wyve8ownn0rez0b/112-Pete-Seeger-Crow-on-the-Cradle.mp3?rlkey=5k46me22rmgur8s86a8d4zusv&st=9cl3papv&dl=1",
        "https://www.dropbox.com/scl/fi/k2kpfmqlsfnxr4oz0pbg8/113-Pete-Seeger-Last-Night-I-Had-the-Strangest-Dream.mp3?rlkey=vx4e0o250n6m3ck3u1od7higq&st=yfe3hcvy&dl=1",
        "https://www.dropbox.com/scl/fi/xsm3bnfhrkj56dys3ztzt/114-Pete-Seeger-Study-War-No-More-Down-by-the-Riverside.mp3?rlkey=ufoh5ewpdlq4n8q1bndd80q75&st=3c2p2ser&dl=1",
        "https://www.dropbox.com/scl/fi/dbaq4frhatfdnq0972frz/115-Pete-Seeger-Bourgeois-Blues.mp3?rlkey=acbsibzyokfiqox7tsfu6r0wy&st=z9o2oe67&dl=1",
        "https://www.dropbox.com/scl/fi/u6wzerd15zrvkdcjn8j4v/116-Pete-Seeger-River-of-My-People.mp3?rlkey=5fsam64c921fdaqcqh9s6qorx&st=dthoyaaa&dl=1",
        "https://www.dropbox.com/scl/fi/tl431qwfwmp6ul8178imj/117-Pete-Seeger-Hold-On-Keep-Your-Hand-on-the-Plow.mp3?rlkey=330qdply3s9c2ldtdehul3bws&st=g1yqcanr&dl=1",
        "https://www.dropbox.com/scl/fi/ar10yzlk07qro4jnxzjki/118-Pete-Seeger-We-Shall-Overcome.mp3?rlkey=lh9ciy19su69jgn26ezumci6f&st=4a52jubs&dl=1",
        "https://www.dropbox.com/scl/fi/h3dt03im3w3n5y8mbg4y1/119-Pete-Seeger-He-Lies-in-the-American-Land.mp3?rlkey=gl9vs5xb0czlgoyk1oqsrmd9k&st=m1gjt9ct&dl=1",
        "https://www.dropbox.com/scl/fi/tcp3rjn6i7qaehfesx1fe/120-Pete-Seeger-Well-May-the-World-Go.mp3?rlkey=174bs5ezbrp5cddy17jta22a3&st=mf38lycx&dl=1",
        "https://www.dropbox.com/scl/fi/acuj2ebotktot14wm3lgu/121-Pete-Seeger-Turn-Turn-Turn.mp3?rlkey=6nfhx4t5o5gfn56bxvoabs00p&st=5dn64hyo&dl=1",
        "https://www.dropbox.com/scl/fi/gy48mfvb34nk43do1b3j6/122-Pete-Seeger-Tomorrow-is-a-Highway.mp3?rlkey=mqz4wn1hvboh9ypfgomn9pe38&st=lk9baw8b&dl=1",
        "https://www.dropbox.com/scl/fi/semgfuv86kw6jxp4ntng3/123-Pete-Seeger-Oh-Had-I-a-Golden-Thread.mp3?rlkey=qvkk1nxj48okd8vq0iu2vvnnr&st=xm09k2mo&dl=1",
        "https://www.dropbox.com/scl/fi/pxccvlylx3gccx9qge6u8/124-Pete-Seeger-We-ll-All-Be-A-Doubling.mp3?rlkey=3s8tijzochmqukeqokn2z2mq0&st=qc9itnz7&dl=1",
        "https://www.dropbox.com/scl/fi/2422dpweps1j2hk5l1y8f/125-Pete-Seeger-Arrange-and-Rearrange.mp3?rlkey=6vjh4qn6fmirpfrawftn86rcx&st=ha3ovv8a&dl=1",
        "https://www.dropbox.com/scl/fi/jf9mdeg88vp4qmm37zgla/126-Pete-Seeger-If-I-Had-a-Hammer-Hammer-Song.mp3?rlkey=4wc2z4hvgueq2b6k6u0q08kw5&st=n1z3ovt3&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
      ] 
      ];

      const cancionessueltas = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",

        ],
        [
         "https://www.dropbox.com/scl/fi/oqxwp2brn9vedmkzh4l19/Akapellah-Ragamuffin-ft.-Ryan-Castro-Prod-by-Afromak-7mWcexYEIU0.mp3?rlkey=imo6nkse36nlw10dv6qvcf72k&st=ieyv27dx&dl=1",
        "https://www.dropbox.com/scl/fi/9qn217yg31bj426uu0gta/AMANISMA-_Di-logo-Conmigo_-_-Alma-Produce-2021-h0biBfjxx9c.mp3?rlkey=wa4ttvbxyyxoj67qw1i6uoas2&st=5b0maki1&dl=1",
        "https://www.dropbox.com/scl/fi/ch8g9ie9hcdbelvqdd562/Azpero-Session-4-Hanna-Hasen-X-Spektra-De-La-Rima-x-Zaru-X-Amanisma-fYM1lzPtH-U.mp3?rlkey=2awdfnojp3g2q0iosn14aq6vl&st=3q73uvkh&dl=1",
        "https://www.dropbox.com/scl/fi/dst4ke27k62qtde5vn6q6/Chelo-Hop-Catarsis-Video-Oficial-OMycCoaFfoo.mp3?rlkey=3i1eff4lmnotagax0d0ea82hp&st=rcc402md&dl=1",
        "https://www.dropbox.com/scl/fi/dbynfhroms47wckwivqov/Chelo-Hop-De-Mi-Para-Mi-Video-Oficial-Prod.-By.-AstrallBass-zsIqCsf8Ayo.mp3?rlkey=k8f1khanspzjwcnnvdz15v3ya&st=ffsczzmh&dl=1",
        "https://www.dropbox.com/scl/fi/ovrmkyizudcv8h1uv61kn/Chelo-Hop-Guerra-Video-Oficial-Prod.-By.-AstrallBass-789zcJvyNwM.mp3?rlkey=vcgknp12kbqvexdm62u5qo2hu&st=vu3wtelb&dl=1",
        "https://www.dropbox.com/scl/fi/2vaxa0vaaix9tpyh0q87z/Chelo-Hop-La-noche-y-Tu-Video-Oficial-Prod.-By.-AstrallBass-mVelnXAGYtM.mp3?rlkey=2tng5x530t7ey416gpdef14st&st=x4jc82v6&dl=1",
        "https://www.dropbox.com/scl/fi/df3k2qs0fyqskwh96mkq7/Chelo-Hop-Morfeo-Video-Oficial-Prod.-By-AstrallBass-FlGXckl1n94.mp3?rlkey=qs9r0co2d8l7vsfrtpczzg9y1&st=sc9b703p&dl=1",
        "https://www.dropbox.com/scl/fi/s51znwlwybwbwocl77rj6/FAENNA-Papeles-y-Mechero-ONESHOT.mp3?rlkey=u624ma7mdgiqeqh2n4yp3oq9k&st=s4fhs7gm&dl=1",
        "https://www.dropbox.com/scl/fi/y6jec9xb5fuyhx8sbwvxa/FAENNA-x-TROZOS-DE-GROOVE-Soniquete-SVtrc_KowBE.mp3?rlkey=w215dlcd5j99nbbukes48b3hg&st=0lxow7os&dl=1",
        "https://www.dropbox.com/scl/fi/nqqlv4hnbbj3o3txalx0u/Las-Ninyas-del-Corro-Pobres-Ricos-ft.-Faenna-Prod.-Esse-Delgado-OH5iG30vvNY.mp3?rlkey=utgtua595i6rgynddlv4gsdxa&st=57zu1mpa&dl=1",
        "https://www.dropbox.com/scl/fi/31bm7cedxwhbzergmmn50/Lily-Allen-_-Smile-Official-Video-0WxDrVUrSvI.mp3?rlkey=xwfs1tx8s9qe48sa9grm4mz5v&st=a8nzdg9l&dl=1",
        "https://www.dropbox.com/scl/fi/7dh8gz3yu1obz5y24uv2y/Manu-Chao-Santa-Fe-Klan-Solamente-Official-Music-Video-Manu-Chao.mp3?rlkey=9odri0hegjdvsc7d1k90mzile&st=d5myrlrq&dl=1",
        "https://www.dropbox.com/scl/fi/pts5g6dcc9kab4pr375jv/Mero-Voltaje-La-Farmakos-La-Muchacha-Video-Ofical.mp3?rlkey=j6disnf63aq33e2t7uu16gucz&st=a4p7i95c&dl=1",
        "https://www.dropbox.com/scl/fi/vq3rfcx0ctqwwjj681x7d/Ring-My-Bell-Anita-Ward-1979-HD.mp3?rlkey=9b9tjop2keg5mqhervv8i0ncz&st=yi3xeq2i&dl=1",
        "https://www.dropbox.com/scl/fi/kdd0d0raklo306vqxkp6t/ROSAL-A-Berghain-Official-Video-feat.-Bj-rk-Yves-Tumor-htQBS2Ikz6c.mp3?rlkey=qv517lexr11lszb8t8ly7273m&st=o5x6bbls&dl=1",
        "https://www.dropbox.com/scl/fi/13s47ps99ozv7027o1rxu/Sof-a-Gabanna-Fui-Silencio-Live-Harrisound-Gwgc6L-o8dI-1.mp3?rlkey=q5cmksk0b9469ky0sh6ie78qw&st=64do7yjv&dl=1",
        "https://www.dropbox.com/scl/fi/l6y6c05tpq84pvs5kf6e2/SOFIA-GABANNA-CARAJO-PROD.LUPITA-S-FRIENDS-7-dtWZ5nQpg.mp3?rlkey=gsj5v9xmu65qmr9qwciyfw4ie&st=0763ihru&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
        
        
        
      ] 
      ];

      const skegsstopheavy = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",

        ],
        [
         "https://www.dropbox.com/scl/fi/0o0su4gpb05olxl14449j/01-Skegss-State-Of-Hawaii.mp3?rlkey=ry9govcjmau5vng09n55ff1tw&st=esrqcd0g&dl=1",
        "https://www.dropbox.com/scl/fi/k6mekglwafrwfonl6dbgj/02-Skegss-So-Excited.mp3?rlkey=gv5wrjigq5ogz8znhw5e1h179&st=qx04m7vl&dl=1",
        "https://www.dropbox.com/scl/fi/srj5ado2g8hn0c3s44h92/03-Skegss-Ain-t-For-The-Faint.mp3?rlkey=krwx3mt9mn5sp8zfp13v2cfzk&st=9r0edx34&dl=1",
        "https://www.dropbox.com/scl/fi/xv3s9ug4exhcutu3bwq14/04-Skegss-I-m-Not-Lost.mp3?rlkey=zhprsb5wq5j7jrmg72rj4ynpz&st=s9miormj&dl=1",
        "https://www.dropbox.com/scl/fi/ntmdyg9uc8f8skafb590f/05-Skegss-Blood-In-The-Sky.mp3?rlkey=lwcikdbav7x8aubh6vyrs7vax&st=ofziojmx&dl=1",
        "https://www.dropbox.com/scl/fi/e0amz0n0coy3r1t8nnk0e/06-Skegss-Old-Maid-Meg.mp3?rlkey=xbk7ylpwsel96yjwv5rj3ifnx&st=k71eq0r6&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

      ] 
      ];

      const tommyskatalites = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
       
        ],
        [
        "https://www.dropbox.com/scl/fi/6csjjdeyapgedeslczxpk/01-Tommy-McCook-Exodus.mp3?rlkey=lrxxyw09rp403e996iamv9jc7&st=gxca13jz&dl=1",
        "https://www.dropbox.com/scl/fi/xf6vivo5vhifl29njuwzi/02-Tommy-McCook-Adam-s-Apple.mp3?rlkey=hr23vkj9lx879180k402nu50w&st=0vwou2hr&dl=1",
        "https://www.dropbox.com/scl/fi/jgpprt0xdyg0u0rvojol2/03-Tommy-McCook-Ska-Ba.mp3?rlkey=ajw6bnpaemd5g66ol4ktab7a6&st=1xar51yx&dl=1",
        "https://www.dropbox.com/scl/fi/adedt9yxoc65jr10ytuvy/04-Tommy-McCook-Freedom-Sounds.mp3?rlkey=4lrw7gjycggw4pnr1sk8becz7&st=63892dag&dl=1",
        "https://www.dropbox.com/scl/fi/rz22j036lfmqvs2m6temf/05-Tommy-McCook-Cow-Gate.mp3?rlkey=jyqa7z8ta85cxboc7lafgkt18&st=7gea4zng&dl=1",
        "https://www.dropbox.com/scl/fi/dvgiad6vc2djw0jt8nc24/06-Tommy-McCook-Don-t-Slam-the-Door.mp3?rlkey=k76rxft9he9ufnlcn90cqt79b&st=z75tmlr7&dl=1",
        "https://www.dropbox.com/scl/fi/2616xr0afmu8s59mbjcxj/07-Tommy-McCook-Trotting-In.mp3?rlkey=uydv37yzrzgruh7rr14ueu4wb&st=jdv9ys97&dl=1",
        "https://www.dropbox.com/scl/fi/dxjjcyx3uf2mssikxf1wy/08-Tommy-McCook-Road-Block.mp3?rlkey=o33p3v3v3ef9e3zlacma61w7a&st=laaolrqr&dl=1",
        "https://www.dropbox.com/scl/fi/vf3hh02h54t73ux0jpz50/09-Tommy-McCook-Ska-Legion.mp3?rlkey=lwrt4c30ys9lh2z89jmrdmcuu&st=lwcbdswy&dl=1",
        "https://www.dropbox.com/scl/fi/ux6his4zdmeydah0986r2/10-Tommy-McCook-Peanut-Vendor.mp3?rlkey=ynzwiz4lre7iuyf75326k2z8t&st=3uvyj463&dl=1",
        "https://www.dropbox.com/scl/fi/pkq9y2mg9sdkinltm8v6v/11-Tommy-McCook-Sauvitt-aka-Sauvito.mp3?rlkey=wchlm4mll2obf40010apt7are&st=0yerbh81&dl=1",
        "https://www.dropbox.com/scl/fi/xuy82339mxh6qwhm3gyfz/12-Tommy-McCook-Junior-Jive.mp3?rlkey=qqxzujkma8a8ggl93xs7kh9vb&st=ij1phwjk&dl=1",
        "https://www.dropbox.com/scl/fi/5ksxa0pid5lz7g4b106r6/13-Tommy-McCook-Wheel-and-Turn.mp3?rlkey=zttmbrneagg43gbib3274sxr2&st=tqulg59x&dl=1",
        "https://www.dropbox.com/scl/fi/avcpsu7nasz5tk0ch6fg4/14-Tommy-McCook-The-Answer.mp3?rlkey=v0fj6thj5dvwgpgxg9f1r430a&st=yam87l6a&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
    
      ] 
      ];

      const mdoutearsofinjustice = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          
       
        ],
        [
        "https://www.dropbox.com/scl/fi/35a57bktqa0lhu0luny5e/01-Mdou-Moctar-Funeral-for-Justice-Injustice-Version.mp3?rlkey=jswyzmblsac6u5iq20opvi831&st=9svf1ngv&dl=1",
        "https://www.dropbox.com/scl/fi/erzi3kgzxojodwvvu7obj/02-Mdou-Moctar-Imouhar-Injustice-Version.mp3?rlkey=li8tzv0f9z0ipjnhgkuzsgucw&st=3w2spo4p&dl=1",
        "https://www.dropbox.com/scl/fi/z5xw7ba89r6vtmzvlpon7/03-Mdou-Moctar-Takoba-Injustice-Version.mp3?rlkey=6wiqjn0jwgfbp8nfu2nlvfbpf&st=sz0fy9f0&dl=1",
        "https://www.dropbox.com/scl/fi/gk6p2k4cjjol36xrm09f5/04-Mdou-Moctar-Sousoume-Tamacheq-Injustice-Version.mp3?rlkey=sak58v0s1w3bwijw32mwv8gqd&st=e47klzlj&dl=1",
        "https://www.dropbox.com/scl/fi/i9fbdoiys8mwagsvm5z5o/05-Mdou-Moctar-Imajighen-Injustice-Version.mp3?rlkey=va2onbf71zirg6moknvvczyti&st=lkgx8eyg&dl=1",
        "https://www.dropbox.com/scl/fi/8ldg8nsj092e8ieuirfl1/06-Mdou-Moctar-Tchinta-Injustice-Version.mp3?rlkey=k8p688bq8hc9cqnwjaxmc3w69&st=syhndmwn&dl=1",
        "https://www.dropbox.com/scl/fi/z1xw6155xpwfkr3p8zzv7/07-Mdou-Moctar-Oh-France-Injustice-Version.mp3?rlkey=hea1c9cylraulbvo6s4h33785&st=vej6oipn&dl=1",
        "https://www.dropbox.com/scl/fi/s29s58ogku1oanwieiwci/08-Mdou-Moctar-Modern-Slaves-Injustice-Version.mp3?rlkey=k7c4bh3ywudorvl2q9r5wdb8x&st=39wu5q7o&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
    
      ] 
      ];

      const manuchaoclandestino = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Blue",
       
        ],
        [
        "https://www.dropbox.com/scl/fi/3s75fmgssije7126z0sng/01-Manu-Chao-Clandestino.mp3?rlkey=05v8h2gwkytbiu7lrxqvbgiij&st=1ii5syft&dl=1",
        "https://www.dropbox.com/scl/fi/m6hmrryvrr9016d8h22k2/02-Manu-Chao-Desaparecido.mp3?rlkey=vq2ds37ga0sn7qw02p0kgftw6&st=0i9am34b&dl=1",
        "https://www.dropbox.com/scl/fi/6w3dtdd7usp2g1lmdjafi/03-Manu-Chao-Bongo-Bong.mp3?rlkey=qyyh0p78fjbdr76hy7x48shun&st=5y90omdt&dl=1",
        "https://www.dropbox.com/scl/fi/kp21c5kzd7l4i5gl7ja77/04-Manu-Chao-Je-ne-t-aime-plus.mp3?rlkey=roso6n19m2mq8kxwsnxccek9s&st=xw3c6z63&dl=1",
        "https://www.dropbox.com/scl/fi/jnckm5fpppypuqdtvpcfm/05-Manu-Chao-Mentira.mp3?rlkey=qmp6hobwvx4qfrmlqlvi8428j&st=x29f0bq9&dl=1",
        "https://www.dropbox.com/scl/fi/lnqw4eg200ayl30oaoq0s/06-Manu-Chao-L-grimas-de-oro.mp3?rlkey=wgks2kgjq7e90zfnq2oey1e9p&st=cyy5l01g&dl=1",
        "https://www.dropbox.com/scl/fi/c42ezeewjcx5nvyz0mtz2/07-Manu-Chao-Mama-Call.mp3?rlkey=zjbmb7cm1n9i8dmffnkqhkjaf&st=dl9zwxii&dl=1",
        "https://www.dropbox.com/scl/fi/zcgytrw4aj6rei2z2uu5p/08-Manu-Chao-Luna-y-sol.mp3?rlkey=7ptbglm7ktmqp9mvdpepe1ciy&st=gzzmplif&dl=1",
        "https://www.dropbox.com/scl/fi/8m0ddaouc52dn66wr7uci/09-Manu-Chao-Por-el-suelo.mp3?rlkey=s8ipl3tu1zjdljcjkoppzms58&st=qzdvanlx&dl=1",
        "https://www.dropbox.com/scl/fi/17q3fhi8va5ile8p35i0x/10-Manu-Chao-Welcome-to-Tijuana.mp3?rlkey=lj09yyi7owiklfssbh3eml216&st=utlg653y&dl=1",
        "https://www.dropbox.com/scl/fi/c9pa1wlyty6szcpkruhut/11-Manu-Chao-D-a-luna...D-a-pena.mp3?rlkey=uarg354s6som0lgen4pat2jee&st=7xlwbika&dl=1",
        "https://www.dropbox.com/scl/fi/erjpbxnyhkb8d2ckn9jog/12-Manu-Chao-Malegr-a.mp3?rlkey=3brnh3f9qo2t9nrwkojc8w9ql&st=gn3pkns7&dl=1",
        "https://www.dropbox.com/scl/fi/o7yjehvk744br7369rcap/13-Manu-Chao-La-vie-2.mp3?rlkey=dkzn8ryid5n8xzuui32argjuh&st=bzr5nvts&dl=1",
        "https://www.dropbox.com/scl/fi/tn4go6vi4cf2r3bokl6k5/14-Manu-Chao-Minha-galera.mp3?rlkey=xcp4vklnm7w72xh4ko696kx5g&st=c7sak967&dl=1",
        "https://www.dropbox.com/scl/fi/75v2tzlrnazqgyyxwd98z/15-Manu-Chao-La-despedida.mp3?rlkey=f94ghxammzu91sg36zouvjck3&st=vuoqwl2g&dl=1",
        "https://www.dropbox.com/scl/fi/0h09gf3bsh18u1wy8ok5a/16-Manu-Chao-El-viento.mp3?rlkey=v3olnhkqdb9t3kxy4oc4dykxu&st=rmcc891y&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
    
      ] 
      ];

      const llhasadelashelaLaLlorona = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          "Sweeping Promises - Hunger for a Way Out",
          
       
        ],
        [
        "https://www.dropbox.com/scl/fi/sbboqkg44lztwdp0z8qe5/01-Lhasa-de-Sela-De-cara-a-la-pared.mp3?rlkey=yr4mqlv8878f4blggkryjdjok&st=9l423w38&dl=1",
        "https://www.dropbox.com/scl/fi/1uyzlb29fjnj4n5z910wy/02-Lhasa-de-Sela-La-celestina.mp3?rlkey=frfik5ub88cz6o5kvif4zn1ra&st=k60o59up&dl=1",
        "https://www.dropbox.com/scl/fi/vlqtpyev5wwmbillnfxzw/03-Lhasa-de-Sela-El-desierto.mp3?rlkey=vyfz147ghohvl4e0n0yt5pi7i&st=5nwji903&dl=1",
        "https://www.dropbox.com/scl/fi/on7mfwltobobcwo3k59le/04-Lhasa-de-Sela-Por-eso-me-quedo.mp3?rlkey=m9vceazkh9uhwjhgl65no9w7q&st=e590nrqv&dl=1",
        "https://www.dropbox.com/scl/fi/t77capum2v6f4ibudy4w5/05-Lhasa-de-Sela-El-payande.mp3?rlkey=dayjnfk6s6styj8zyiv3za7k5&st=4ync0l83&dl=1",
        "https://www.dropbox.com/scl/fi/bi0th5556qao7tmczk4tn/06-Lhasa-de-Sela-Los-peces.mp3?rlkey=jc6ygoerjsf0cqcy1539ub48r&st=ncdj5qz1&dl=1",
        "https://www.dropbox.com/scl/fi/mvtnvp6t3w8j5pycoftjh/07-Lhasa-de-Sela-Floricanto.mp3?rlkey=rmies5u4g5zwupgc0oroxc91o&st=9zrglg5c&dl=1",
        "https://www.dropbox.com/scl/fi/g8s67jjrkj57lljftc1lp/08-Lhasa-de-Sela-Desdenosa.mp3?rlkey=abvwjjbvpcfopz1a3x2dzp3k4&st=em9tc855&dl=1",
        "https://www.dropbox.com/scl/fi/cdnnno8pt9yknk732lleh/09-Lhasa-de-Sela-El-pajaro.mp3?rlkey=88exm6zgixhn27y038qr4xcto&st=pxzguu9h&dl=1",
        "https://www.dropbox.com/scl/fi/nahkamr1y1pfimjwp224o/10-Lhasa-de-Sela-Mi-vanidad.mp3?rlkey=t2zyupg5csyaq1xcjpko5rbuo&st=g5cr5jwg&dl=1",
        "https://www.dropbox.com/scl/fi/u55k2ghj2w6wo4dxvaklc/11-Lhasa-de-Sela-El-arbor-del-olvido.mp3?rlkey=axinh9zsr9arlphuhcseqffee&st=582fuxor&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        
      ] 
      ];

      const jeremiealbinotimesun= [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          
       
        ],
        [
        "https://www.dropbox.com/scl/fi/gfolausa7zkmr4qc57kuy/01-Jeremie-Albino-I-Don-t-Mind-Waiting.mp3?rlkey=l0gssd2r6piz00slahz5nbca5&st=npjopjt6&dl=1",
        "https://www.dropbox.com/scl/fi/3eey81dd8iu0i4safqwvs/02-Jeremie-Albino-Baby-Ain-t-It-Cold-Outside.mp3?rlkey=gqpteqog0hx67afc76s3wzn03&st=r9urlsgp&dl=1",
        "https://www.dropbox.com/scl/fi/idzd0ow4606dnss6ja5g7/03-Jeremie-Albino-Let-Me-Lay-My-Head.mp3?rlkey=bcd4k29xk5f4yesd9peq5kams&st=3y1bns3j&dl=1",
        "https://www.dropbox.com/scl/fi/z8hjp02e0ctyw9v35wke4/04-Jeremie-Albino-Our-Time-In-The-Sun.mp3?rlkey=serm1g512kucgarij0s544e6w&st=7rrpvuqj&dl=1",
        "https://www.dropbox.com/scl/fi/c6es5dvt48r8azrzhltn8/05-Jeremie-Albino-Rolling-Down-The-405.mp3?rlkey=i9voak8j7qguaygzyu8euuxez&st=vjlwxvt2&dl=1",
        "https://www.dropbox.com/scl/fi/5si4d75wdg2ybm42z1v5f/06-Jeremie-Albino-So-Many-Ways-To-Say-I-Love-You.mp3?rlkey=r71alvkq62tbqs95fxlot18h5&st=p5k0ef7w&dl=1",
        "https://www.dropbox.com/scl/fi/3opit90gspvst0vwl4n4c/07-Jeremie-Albino-Struggling-With-The-Bottle.mp3?rlkey=em02ud81dyonb2bxb5j3dr5zf&st=2v3892bs&dl=1",
        "https://www.dropbox.com/scl/fi/73on5clkgynb0s7jymam6/08-Jeremie-Albino-Give-It-To-Me-One-Last-Time.mp3?rlkey=hcm66gfk2t1zckaw0pc0kb1ym&st=35b161nh&dl=1",
        "https://www.dropbox.com/scl/fi/csv21br91t9swlwzxv9n0/09-Jeremie-Albino-Dinner-Bell.mp3?rlkey=17jwqnk332h2gsow99009acp8&st=agu8rxpx&dl=1",
        "https://www.dropbox.com/scl/fi/ougweduttri5g5n9241sa/10-Jeremie-Albino-Since-I-ve-Been-Knowing-You.mp3?rlkey=1hn0fpz8usffoxs16ru6wdw2j&st=k2hm18vv&dl=1",
        "https://www.dropbox.com/scl/fi/2hnkjjcr6f7os71e3y0iw/11-Jeremie-Albino-Gimme-Some.mp3?rlkey=qaeijy1t3czyy5ndj2p1donmb&st=4wcwmjd7&dl=1",
        "https://www.dropbox.com/scl/fi/7fn51blcct4yaefk18qwb/12-Jeremie-Albino-Hold-Me-Tight.mp3?rlkey=9e9ztqqd29eg5j6dc5ilouwb9&st=ci0l0rk7&dl=1",
        "https://www.dropbox.com/scl/fi/5f1xwv73h5bbpp4u1ywo8/02-Cat-Clyde-Jeremie-Albino-Been-Worryin.mp3?rlkey=clpujll5hlbfe0nb5yje66rrb&st=szsq43fi&dl=1",
        "https://www.dropbox.com/scl/fi/ia43h7vwl56o0vvr9jic9/04-Cat-Clyde-Jeremie-Albino-Freight-Train.mp3?rlkey=50hsxp2o31rhz9pebhpsj6qsv&st=4x9e62k8&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        

        
        
      ] 
      ];

      const vietnamnight = [
        [
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",

          "Sweeping Promises - Hunger for a Way Out",
          "Sweeping Promises - Cross Me Out",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          "Sweeping Promises - Blue",
          
          
       
        ],
        [
        "https://www.dropbox.com/scl/fi/g0xnv0jbmwx9n4kf2pjzw/01-Ph-ng-T-m-C-Nh-m-N-o-Remember-the-Night.mp3?rlkey=4ztabs0fogk2p1jc4jb37zfzl&st=4ct2chfw&dl=1",
        "https://www.dropbox.com/scl/fi/tfpo3ogkj9iahyr4o40z8/02-Ph-ng-T-m-Bu-n-18-Sorrow-At-18.mp3?rlkey=sq97ktijju54ypmxwkyg2k4ic&st=0pkojs0y&dl=1",
        "https://www.dropbox.com/scl/fi/peniv3zru0w3lsvs90c3t/03-Ph-ng-T-m-20-40-20-40.mp3?rlkey=e1fzk4qxng8k8xjaqfeq7ouev&st=z251jdgv&dl=1",
        "https://www.dropbox.com/scl/fi/lzcrkoy4fqeqtoq8g602z/04-Ph-ng-T-m-Anh-u-Em-Wherever-You-Are-I-Will-Be-There.mp3?rlkey=6qgrnvhae4osyn13w2j56lg73&st=kvz54bv6&dl=1",
        "https://www.dropbox.com/scl/fi/4cubu6cgbqq8s8obtqy8q/05-Ph-ng-T-m-N-u-C-Xa-Nhau-If-We-re-Far-Apart.mp3?rlkey=on0iftptlc1dl8zdw5a0w7kad&st=luyvqug1&dl=1",
        "https://www.dropbox.com/scl/fi/y4roern97mu1zcg0dja0w/06-Ph-ng-T-m-Ph-t-Say-M-In-My-Dream.mp3?rlkey=2q1d5x4vkq4oyvaabw8sukov3&st=kecd8kh3&dl=1",
        "https://www.dropbox.com/scl/fi/si4dzo0bxibdxr5dcw09o/07-Ph-ng-T-m-m-Huy-n-Di-u-Magical-Night.mp3?rlkey=g1sl7s2txedf165u453wifq5p&st=mzt0x7k5&dl=1",
        "https://www.dropbox.com/scl/fi/6ixvb2ziydzk63a1xtwz0/08-Ph-ng-T-m-Nh-p-n-Vui-A-Merry-Tune.mp3?rlkey=auivz4q5uu9ybgasnyttjfk08&st=0gff14gq&dl=1",
        "https://www.dropbox.com/scl/fi/4lm5zg6btjjo5p9wbc2c8/09-Ph-ng-T-m-Ai_-Who_.mp3?rlkey=su2rz50f4v9cbfx1na0spvayv&st=183a1rk8&dl=1",
        "https://www.dropbox.com/scl/fi/1v7dovdddog3rikvxcbms/10-Ph-ng-T-m-V-n-Y-u-Ho-i-Still-Loving-You-Always.mp3?rlkey=nijjq0hb8qm4zwdh46r0qukhu&st=qsejf2wd&dl=1",
        "https://www.dropbox.com/scl/fi/97oo9zzxm0esy6nj33vcm/11-Ph-ng-T-m-Ng-y-Ph-p-C-a-L-nh-A-Soldier-s-Day-of-Leave.mp3?rlkey=n6kxbqdig42ia44fucdk9bc2l&st=aw6ur7gq&dl=1",
        "https://www.dropbox.com/scl/fi/ds3xzsbxoeiouqlq6uq9f/12-Ph-ng-T-m-L-Th-The-Letter.mp3?rlkey=ypqb2givbswjmmtemd30c86ch&st=hxop9uak&dl=1",
        "https://www.dropbox.com/scl/fi/j0zimgitis4bzr0xm93mk/13-Ph-ng-T-m-i-T-m-Double-Eight.mp3?rlkey=dkncab8cat99q270b95bn6vl3&st=aflw4og6&dl=1",
        "https://www.dropbox.com/scl/fi/dkd6jwocgxs651fqs00a7/14-Ph-ng-T-m-Th-n-T-ng-Idol.mp3?rlkey=394l3f3sffrcmlpxwj1go1rz1&st=iv95kmmd&dl=1",
        "https://www.dropbox.com/scl/fi/m8weemf97gbjd6gor6ywg/15-Ph-ng-T-m-Nh-M-nh-Anh-Th-i-Missing-Only-You.mp3?rlkey=dplbjp731c1d75tpy8quucq26&st=4psr8pru&dl=1",
        "https://www.dropbox.com/scl/fi/kblhygaskfw7ke0kl5vjx/16-Ph-ng-T-m-60-N-m-60-Years.mp3?rlkey=3xy3tpngglxsga4za6glvqbz4&st=90gg7fy1&dl=1",
        "https://www.dropbox.com/scl/fi/wqafk11keen2sf2xwi2f2/17-Ph-ng-T-m-T-nh-L-nh-A-Soldier-s-Love.mp3?rlkey=zi5u8tg5awk279erio5zgjlps&st=eowbz0as&dl=1",
        "https://www.dropbox.com/scl/fi/yegxyxchqonyi9wli17uh/18-Ph-ng-T-m-Bu-n-L-n-Th-nh-Ph-The-Sadness-of-the-City.mp3?rlkey=7cclooykzcii5dzdeb3b2vt8g&st=pnugky90&dl=1",
        "https://www.dropbox.com/scl/fi/x9nbdla8g6j9qovcwlvj2/19-Ph-ng-T-m-L-ng-Trai-20-Heart-of-a-20-year-old.mp3?rlkey=u066z7p09lpgtv6v11c2a110h&st=aknjp7na&dl=1",
        "https://www.dropbox.com/scl/fi/8ihch2gieuk7ic5mpskwo/20-Ph-ng-T-m-N-u-C-Em-If-I-Have-You.mp3?rlkey=itwo1rjryu6gpw8dc6dmmqi81&st=hxyqcoiv&dl=1",
        "https://www.dropbox.com/scl/fi/5mm0kijg1yff0e396kulc/21-Ph-ng-T-m-T-nh-M-Dreamy-Love.mp3?rlkey=ha4bpoiye46cs4821hx3g7rwc&st=xy7ajpxg&dl=1",
        "https://www.dropbox.com/scl/fi/eagn1hphudd45mfknfm0q/22-Ph-ng-T-m-B-c-Giang-H-My-Wonderful-Journey.mp3?rlkey=1at58j00tow1lvyzufsh27bhb&st=o2gmijn6&dl=1",
        "https://www.dropbox.com/scl/fi/0wr8xbdf7525nhvvqpui3/23-Ph-ng-T-m-Nh-ng-Ng-y-Qua-Bygone-Twisted-Days.mp3?rlkey=deb59a0cg34ds6aat46xu124f&st=ty11z1n2&dl=1",
        "https://www.dropbox.com/scl/fi/ee1vvru9aiujjt1gixk4d/24-Ph-ng-T-m-C-n-Nh-G-Kh-ng-Do-You-Remember_.mp3?rlkey=vu36g67kv667zrmovcb583kl8&st=u2kuohcv&dl=1",
        "https://www.dropbox.com/scl/fi/4bmiuwu3jlidu0p77gwa6/25-Ph-ng-T-m-Th-H-y-C-n-Xa-L-m-Still-So-Far-Away.mp3?rlkey=d871ea91howoedkjufakgkjto&st=uive6d74&dl=1",
        ],
        [
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",
        "https://www.dropbox.com/scl/fi/117jvprp7eznz1ngxctup/sphunger.jpg?rlkey=pzbwoatj06thqln7tenz720wd&st=rqmyri6v&dl=1",

        
        

        
        
      ] 
      ];






      

      


      