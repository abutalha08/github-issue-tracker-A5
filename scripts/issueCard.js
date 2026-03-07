// const buttonContainer = document.getElementById('btnContainer');

const loadAllIssues = () => {
  //Using for active all btn
  setActiveButton(btnAll);

  manageSpinner(true);
  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((response) => response.json())
    .then((json) => displayAllIssues(json.data));
};

//Loading Spinner
const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("issueCard").classList.add("hidden");
  } else {
    document.getElementById("issueCard").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

// {
//     "id": 1,
//     "title": "Fix navigation menu on mobile devices",
//     "description": "The navigation menu doesn't collapse properly on mobile devices. Need to fix the responsive behavior.",
//     "status": "open",
//     "labels": [
//         "bug",
//         "help wanted"
//     ],
//     "priority": "high",
//     "author": "john_doe",
//     "assignee": "jane_smith",
//     "createdAt": "2024-01-15T10:30:00Z",
//     "updatedAt": "2024-01-15T10:30:00Z"
// }

//Load Issue details
const loadIssueDetail = async (id) => {
  const url = `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`;
  // console.log(url);
  const response = await fetch(url);
  const details = await response.json();
  displayIssueDetails(details.data);
};
// Display issue details in modals
const displayIssueDetails = (issue) => {
  console.log(issue);

  const detailsIssueLabels = issue.labels
    .map((label) => {
      let color;

      if (label.toLowerCase() === "bug") {
        color = "text-red-500 font-bold bg-red-200 border-red-300";
      } else if (label.toLowerCase() === "help wanted") {
        color = "text-yellow-600 font-bold bg-yellow-100 border-yellow-400";
      } else if (label.toLowerCase() === "enhancement") {
        color = "text-green-600 font-bold border-green-400 bg-green-200";
      } else {
        color = "text-gray-500 font-bold border-gray-300 bg-blue-200";
      }

      return `
      <span class="text-xs px-3 py-1 rounded-full border ${color}">
        ${label}
      </span>
      `;
    })
    .join("");

  const detailsBox = document.getElementById("issueDetailsContainer");

  detailsBox.innerHTML = `
   <!-- Title & Status -->
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold">${issue.title}</h2>
        <span class="text-green-600 bg-green-100 px-3 py-1 rounded-full text-sm font-medium">${issue.status}</span>
      </div>

      <!-- Sub info -->
      <div class="flex items-center gap-2 text-gray-500 mb-4 text-sm">
        <span>${issue.status} by <b>${issue.author}</b></span>
        <span>&bull;</span>
        <span>${new Date(issue.createdAt).toLocaleDateString()}</span>
      </div>

      <!-- Tags -->
      <div class="flex gap-2 mb-4 flex-wrap">
           ${detailsIssueLabels}
    </div>

      <!-- Description -->
      <p class="text-gray-700 mb-6">
        ${issue.description}
      </p>

      <!-- Assignee & Priority -->
      <div class="bg-gray-100 rounded-lg p-4 flex justify-between items-center mb-6">
        <div>
          <p class="text-gray-500 text-sm">Assignee:</p>
          <p class="font-semibold">${issue.assignee}</p>
        </div>
        <div>
          <p class="text-gray-500 text-sm mb-2">Priority:</p>
          <span class="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">${issue.priority}</span>
        </div>
      </div>
  
  
  
  `;

  document.getElementById("customModal").showModal();
};
//All issue display
const displayAllIssues = (issues) => {
  // console.log(issues);

  const issueCardContainer = document.getElementById("issueCard");
  const issueCountElement = document.getElementById("issueCount");
  issueCardContainer.innerHTML = "";

  issueCountElement.textContent = issues.length;

  //     {
  //     "id": 40,
  //     "title": "Implement activity logging",
  //     "description": "Add comprehensive activity logs for audit trail and debugging purposes.",
  //     "status": "open",
  //     "labels": [
  //         "enhancement"
  //     ],
  //     "priority": "medium",
  //     "author": "logger_leo",
  //     "assignee": "alex_perf",
  //     "createdAt": "2024-01-22T14:00:00Z",
  //     "updatedAt": "2024-01-22T14:00:00Z"
  // }

  issues.forEach((issue) => {
    // console.log(issue);

    //For dynamic border colors and open ,closed status
    let borderColor;
    let image;

    if (issue.status.toLowerCase() == "open") {
      borderColor = "border-t-4 border-green-500";
      image = `./assets/Open-Status.png`;
    } else {
      borderColor = "border-t-4 border-purple-500";
      image = "./assets/Closed-Status.png";
    }

    //For dynamic labels
    const labelsHtml = issue.labels
      .map((label) => {
        let color;

        if (label.toLowerCase() === "bug") {
          color = "text-red-500 font-bold bg-red-200 border-red-300";
        } else if (label.toLowerCase() === "help wanted") {
          color = "text-yellow-600 font-bold bg-yellow-100 border-yellow-400";
        } else if (label.toLowerCase() === "enhancement") {
          color = "text-green-600 font-bold border-green-400 bg-green-200";
        } else {
          color = "text-gray-500 font-bold border-gray-300 bg-blue-200";
        }

        return `
      <span class="text-xs px-3 py-1 rounded-full border ${color}">
        ${label}
      </span>
      `;
      })
      .join("");

    const issueCard = document.createElement("div");
    issueCard.innerHTML = `<div class="bg-white rounded-xl ${borderColor} shadow border-t-4 border-green-500 p-5 flex flex-col h-full">

    <!-- Top Section -->
    <div class="flex justify-between items-start mb-3">

      <div class="">
        <img src="${image}">
      </div>

       <span class="${
         issue.priority === "high"
           ? "bg-red-100 text-red-500"
           : issue.priority === "medium"
             ? "bg-yellow-100 text-red-500"
             : "bg-gray-100 text-gray-500"
       } text-xs font-semibold px-3 py-1 rounded-full">
                    ${issue.priority}
                </span>

    </div>

    <!-- Title -->
    <h2 class="text-lg font-semibold text-gray-800 mb-2">
      ${issue.title}
    </h2>

    <!-- Description -->
    <p class="text-gray-500 text-sm mb-4 grow">
      ${issue.description}
    </p>

    <!-- Tags -->
    <div class="flex gap-2 mb-4 flex-wrap">
           ${labelsHtml}
    </div>

    <hr>

    <!-- Footer -->
    <div class=" text-sm text-gray-500 mt-3">

      <p>#1 by ${issue.author}</p>

      <p>${new Date(issue.createdAt).toLocaleDateString()}</p>

    </div>

  </div>`;

    issueCard.addEventListener("click", () => {
      loadIssueDetail(issue.id);
    });
    issueCardContainer.append(issueCard);
  });
  manageSpinner(false);
};

//Search Button
document.getElementById("btnSearch").addEventListener("click", function () {
  const input = document.getElementById("inputSearch");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((res) => res.json())
    .then((data) => {
      const allIssues = data.data;
      // console.log(allIssues);
      const filterIssues = allIssues.filter((issue) =>
        issue.title.toLowerCase().includes(searchValue),
      );
      displayAllIssues(filterIssues);
    });
});

const btnAll = document.getElementById("btnAll");
const btnOpen = document.getElementById("btnOpen");
const btnClosed = document.getElementById("btnClosed");

const setActiveButton = (activeBtn) => {
  [btnAll, btnOpen, btnClosed].forEach((btn) => {
    btn.classList.remove("btn-active", "btn-primary");
    btn.classList.add("btn-outline");
  });

  activeBtn.classList.remove("btn-outline");
  activeBtn.classList.add("btn-active", "btn-primary");
};

//For open btn
btnOpen.addEventListener("click", () => {
  setActiveButton(btnOpen);

  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((res) => res.json())
    .then((data) => {
      const openIssues = data.data.filter((issue) => issue.status === "open");

      displayAllIssues(openIssues);
    });
});

//For closed btn
btnClosed.addEventListener("click", () => {
  setActiveButton(btnClosed);

  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((res) => res.json())
    .then((data) => {
      const closedIssues = data.data.filter(
        (issue) => issue.status === "closed",
      );

      displayAllIssues(closedIssues);
    });
});

loadAllIssues();
