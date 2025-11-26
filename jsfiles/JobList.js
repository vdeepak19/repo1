const jobs = [
  { title: "Frontend Developer", company: "Google", location: "Hyderabad" },
  { title: "Backend Developer", company: "Amazon", location: "Bangalore" },
  { title: "Full Stack Engineer", company: "Infosys", location: "Chennai" },
  { title: "UI/UX Designer", company: "TCS", location: "Pune" },
];

const container = document.getElementById("jobContainer");
const input = document.getElementById("searchBox");
// const resultDiv = document.getElementById("searchResults");
// console.log(searchBox);
function displayJobs(list) {
    container.innerHTML = "";
list.forEach(job => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `
    <h3>${job.title}</h3>
    <p>${job.company}</p>
    <span>${job.location}</span>
  `;
  container.appendChild(div);
});
}
input.oninput = () => {
  const keyword = input.value.toLowerCase();
  const filtered = jobs.filter(job => 
    job.title.toLowerCase().includes(keyword)||
    job.company.toLowerCase().includes(keyword)||
    job.location.toLowerCase().includes(keyword)

  );
  displayJobs(filtered);
};
// initial show all
displayJobs(jobs);