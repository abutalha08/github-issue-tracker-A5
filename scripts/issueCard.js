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
    issues.forEach(issue => {
        console.log(issue);

        const issueCard = document.createElement("div");
        issueCard.innerHTML = `<div class="bg-white rounded-xl shadow border-t-4 border-green-500 p-5">

    <!-- Top Section -->
    <div class="flex justify-between items-start mb-3">

      <div class="w-8 h-8 flex items-center justify-center bg-green-100 rounded-full">
        <i class="fa-solid fa-rotate text-green-500 text-sm"></i>
      </div>

      <span class="bg-red-100 text-red-500 text-xs font-semibold px-3 py-1 rounded-full">
        HIGH
      </span>

    </div>

    <!-- Title -->
    <h2 class="text-lg font-semibold text-gray-800 mb-2">
      Fix Navigation Menu On Mobile Devices
    </h2>

    <!-- Description -->
    <p class="text-gray-500 text-sm mb-4">
      The navigation menu doesn't collapse properly on mobile devices...
    </p>

    <!-- Tags -->
    <div class="flex gap-2 mb-4">

      <span class="text-red-500 border border-red-300 text-xs px-3 py-1 rounded-full">
        BUG
      </span>

      <span class="text-yellow-600 border border-yellow-400 text-xs px-3 py-1 rounded-full">
        HELP WANTED
      </span>

    </div>

    <hr>

    <!-- Footer -->
    <div class=" text-sm text-gray-500 mt-3">

      <p>#1 by john_doe</p>

      <p>1/15/2024</p>

    </div>

  </div>`;
  issueCardContainer.append(issueCard);
        
    });
    



    }



// loadButtons();




