// const buttonContainer = document.getElementById('btnContainer');

const loadAllIssues =()=>{
     fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((response) => response.json())
    .then((json)=> displayAllIssues(json.data));
}

const displayAllIssues =(issues)=>{

    console.log(issues);

    const issueCardContainer = document.getElementById("issueCard");
    issueCardContainer.innerHTML ="";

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


    issues.forEach(issue => {
        console.log(issue);


        //For dynamic border colors and open ,closed status
        let borderColor;
        
        if(issue.priority.toLowerCase() == "medium" || issue.priority.toLowerCase() == "high") {
            
            borderColor = "border-t-4 border-green-500";
            image = `/assets/Open-Status.png`;
        }else{
            borderColor = "border-t-4 border-purple-500";
            image = "/assets/Closed- Status .png"
        }

        //For dynamic labels
        const labelsHtml = issue.labels.map(label => {

      let color;

      if (label.toLowerCase() === "bug") {
        color = "text-red-500 font-bold bg-red-200 border-red-300";
      }
      else if (label.toLowerCase() === "help wanted") {
        color = "text-yellow-600 font-bold bg-yellow-100 border-yellow-400";
      }
      else if (label.toLowerCase() === "enhancement") {
        color = "text-green-600 font-bold border-green-400 bg-green-200";
      }
      else {
        color = "text-gray-500 font-bold border-gray-300 bg-blue-200";
      }

      return `
      <span class="text-xs px-3 py-1 rounded-full border ${color}">
        ${label}
      </span>
      `;

    }).join("");

        const issueCard = document.createElement("div");
        issueCard.innerHTML = `<div class="bg-white rounded-xl ${borderColor} shadow border-t-4 border-green-500 p-5 flex flex-col h-full">

    <!-- Top Section -->
    <div class="flex justify-between items-start mb-3">

      <div class="">
        <img src="${image}">
      </div>

       <span class="${
                    issue.priority === "high" ? "bg-red-100 text-red-500" :
                    issue.priority === "medium" ? "bg-yellow-100 text-red-500" :
                    "bg-gray-100 text-gray-500"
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
  issueCardContainer.append(issueCard);
        
    });
    



    }



// loadButtons();




