import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";  // Fixed 'colletion' to 'collection'

const firebaseConfig = {
  apiKey: "AIzaSyBMMsLTdu814V0_d_e9dqgdsvziormo7jg",
  authDomain: "cinestar18rfmp.firebaseapp.com",
  projectId: "cinestar18rfmp",
  storageBucket: "cinestar18rfmp.firebasestorage.app",
  messagingSenderId: "132982403365",
  appId: "1:132982403365:web:59dfe2922bb3822cb46acc"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const getCines = async () => {
    const id = (new URLSearchParams(window.location.search)).get('id'); // Getting the 'id' query parameter
    const cines = collection(db, "cines");  // Fixed 'colletion' to 'collection'

    try {
        const querySnapshot = await getDocs(cines);
        let html = `<br/><h1>Nuestros Cines</h1><br/>`;

        querySnapshot.forEach(doc => {
            const cine = doc.data();
            html += `
                <div class="contenido-cine">
                    <img src="img/cine/${cine.id}.1.jpg" width="227" height="170"/>
                    <div class="datos-cine">
                        <h4>${cine.RazonSocial}</h4><br/>
                        <span>${cine.Direccion} - ${cine.Detalle}<br/><br/>Teléfono: ${cine.Telefonos}</span>
                    </div>
                    <br/>
                    <a href="cine.html?id=${cine.id}">
                        <img src="img/varios/ico-info2.png" width="150" height="40"/>
                    </a>
                </div>
            `;
        });

        document.getElementById('contenido-interno').innerHTML = html;
    } catch (error) {
        console.error("Error fetching data from Firestore: ", error);
    }
};

getCines();
