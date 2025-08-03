/**const jobForm = document.getElementById('jobForm');
const jobList = document.getElementById('jobList');

// Load saved jobs
let jobs = JSON.parse(localStorage.getItem('jobs')) || [];

function saveJobsToStorage() {
  localStorage.setItem('jobs', JSON.stringify(jobs));
  
}

function renderJobs() {
  jobList.innerHTML = '';

  if (jobs.length === 0) {
    jobList.innerHTML = '<p>No jobs saved yet.</p>';
    return;
  }

  jobs.forEach((job, index) => {
    const div = document.createElement('div');
    div.className = `job ${job.status === 'Applied' ? 'applied' : ''}`;

    div.innerHTML = `
      <strong>${job.jobTitle}</strong> at <em>${job.company}</em><br>
      <a href="${job.link}" target="_blank">Open Job Link</a><br>
      <small>Source: ${job.source}</small><br>
      <small>Notes: ${job.notes}</small><br>
      <small>Status: ${job.status}</small><br>
      <small>Date Added: ${job.dateAdded}</small>
      <div class="actions">
        <button onclick="markApplied(${index})">✅ Mark Applied</button>
        <button onclick="deleteJob(${index})">❌ Delete</button>
      </div>
    `;

    jobList.appendChild(div);
  });
}

function markApplied(index) {
  jobs[index].status = 'Applied';
  saveJobsToStorage();
  renderJobs();
}

function deleteJob(index) {
  if (confirm('Are you sure you want to delete this job?')) {
    jobs.splice(index, 1);
    saveJobsToStorage();
    renderJobs();
  }
}

jobForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const job = {
    jobTitle: document.getElementById('jobTitle').value,
    company: document.getElementById('company').value,
    link: document.getElementById('link').value,
    source: document.getElementById('source').value,
    notes: document.getElementById('notes').value,
    status: 'Pending',
    dateAdded: new Date().toISOString().split('T')[0] // Auto date
  };

  jobs.push(job);
  saveJobsToStorage();
  renderJobs();
  jobForm.reset();
});

renderJobs();**/






// ✅ Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// ✅ Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAqcOKGSD0CqMmVupWKxpm6V89ZOaVAzxA",
  authDomain: "joblinksaver.firebaseapp.com",
  projectId: "joblinksaver",
  storageBucket: "joblinksaver.firebasestorage.app",
  messagingSenderId: "981256477906",
  appId: "1:981256477906:web:27f8231929e6850063e10b",
  measurementId: "G-GY8GXM95PK"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const jobForm = document.getElementById('jobForm');
const jobList = document.getElementById('jobList');

// ✅ Load and render jobs from Firestore
async function renderJobs() {
  jobList.innerHTML = '';

  const querySnapshot = await getDocs(collection(db, "jobs"));
  if (querySnapshot.empty) {
    jobList.innerHTML = '<p>No jobs saved yet.</p>';
    return;
  }

  querySnapshot.forEach((docSnap) => {
    const job = docSnap.data();
    const div = document.createElement('div');
    div.className = `job ${job.status === 'Applied' ? 'applied' : ''}`;

    div.innerHTML = `
      <strong>${job.jobTitle}</strong> at <em>${job.company}</em><br>
      <a href="${job.link}" target="_blank">Open Job Link</a><br>
      <small>Source: ${job.source}</small><br>
      <small>Notes: ${job.notes}</small><br>
      <small>Status: ${job.status}</small><br>
      <small>Date Added: ${job.dateAdded}</small>
      <div class="actions">
        <button onclick="markApplied('${docSnap.id}')">✅ Mark Applied</button>
        <button onclick="deleteJob('${docSnap.id}')">❌ Delete</button>
      </div>
    `;

    jobList.appendChild(div);
  });
}

// ✅ Add new job to Firestore
jobForm.addEventListener('submit', async function (e) {
  e.preventDefault();

  const job = {
    jobTitle: document.getElementById('jobTitle').value,
    company: document.getElementById('company').value,
    link: document.getElementById('link').value,
    source: document.getElementById('source').value,
    notes: document.getElementById('notes').value,
    status: 'Pending',
    dateAdded: new Date().toISOString().split('T')[0]
  };

  await addDoc(collection(db, "jobs"), job);
  jobForm.reset();
  renderJobs();
});

// ✅ Delete job from Firestore
window.deleteJob = async function (docId) {
  if (confirm('Are you sure you want to delete this job?')) {
    await deleteDoc(doc(db, "jobs", docId));
    renderJobs();
  }
};

// ✅ Update job status in Firestore
window.markApplied = async function (docId) {
  const jobRef = doc(db, "jobs", docId);
  await updateDoc(jobRef, {
    status: "Applied"
  });
  renderJobs();
};

// ✅ Initial load
renderJobs();
