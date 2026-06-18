document.addEventListener("DOMContentLoaded", function () {
  const searchButton = document.getElementById("search-btn");
  const usernameInput = document.getElementById("user-input");
  const statsContainer = document.querySelector(".stats-container");
  const hint = document.getElementById("hint");
  const cardStatsContainer = document.querySelector(".stats-cards");

  const easyRing = document.querySelector(".easy-progress");
  const mediumRing = document.querySelector(".medium-progress");
  const hardRing = document.querySelector(".hard-progress");
  const easyLabel = document.getElementById("easy-label");
  const mediumLabel = document.getElementById("medium-label");
  const hardLabel = document.getElementById("hard-label");

  const CIRCUMFERENCE = 2 * Math.PI * 52; // r=52 in the SVG

  function setHint(message, isError) {
    hint.textContent = message;
    hint.classList.toggle("error", Boolean(isError));
  }

  function validateUsername(username) {
    if (username.trim() === "") {
      setHint("Enter a username to look up.", true);
      return false;
    }
    const regex = /^[a-zA-Z0-9_-]{1,15}$/;
    const isMatching = regex.test(username);
    if (!isMatching) {
      setHint("That username has unsupported characters.", true);
    } else {
      setHint(
        "Letters, numbers, hyphen and underscore. Up to 15 characters.",
        false,
      );
    }
    return isMatching;
  }

  async function fetchUserDetails(username) {
    try {
      searchButton.textContent = "Searching…";
      searchButton.disabled = true;
      statsContainer.classList.remove("is-visible", "is-message");

      const proxyUrl = "https://cors-anywhere.herokuapp.com/";
      const targetUrl = "https://leetcode.com/graphql/";

      const myHeaders = new Headers();
      myHeaders.append("content-type", "application/json");

      const graphql = JSON.stringify({
        query:
          "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
        variables: { username: `${username}` },
      });
      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: graphql,
      };

      const response = await fetch(proxyUrl + targetUrl, requestOptions);
      if (!response.ok) {
        throw new Error("Couldn't reach LeetCode. Try again in a moment.");
      }
      const parsedData = await response.json();
      if (!parsedData.data || !parsedData.data.matchedUser) {
        throw new Error(`No profile found for @${username}.`);
      }
      displayUserData(parsedData);
      statsContainer.classList.add("is-visible");
    } catch (error) {
      statsContainer.innerHTML = error.message;
      statsContainer.classList.add("is-message");
    } finally {
      searchButton.textContent = "Search";
      searchButton.disabled = false;
    }
  }

  function updateRing(solved, total, label, ring) {
    const ratio = total > 0 ? solved / total : 0;
    const fill = ring.querySelector(".ring-fill");
    fill.style.strokeDashoffset = CIRCUMFERENCE * (1 - ratio);
    label.textContent = `${solved}/${total}`;
  }

  function displayUserData(parsedData) {
    const counts = parsedData.data.allQuestionsCount;
    const solved = parsedData.data.matchedUser.submitStats.acSubmissionNum;
    const totals = parsedData.data.matchedUser.submitStats.totalSubmissionNum;

    updateRing(solved[1].count, counts[1].count, easyLabel, easyRing);
    updateRing(solved[2].count, counts[2].count, mediumLabel, mediumRing);
    updateRing(solved[3].count, counts[3].count, hardLabel, hardRing);

    const cardsData = [
      { label: "Total Submissions", value: totals[0].submissions },
      { label: "Easy Submissions", value: totals[1].submissions },
      { label: "Medium Submissions", value: totals[2].submissions },
      { label: "Hard Submissions", value: totals[3].submissions },
    ];

    cardStatsContainer.innerHTML = cardsData
      .map(
        (data) => `
          <div class="card">
            <h4>${data.label}</h4>
            <p>${data.value}</p>
          </div>`,
      )
      .join("");
  }

  function runSearch() {
    const username = usernameInput.value;
    if (validateUsername(username)) {
      fetchUserDetails(username);
    }
  }

  searchButton.addEventListener("click", runSearch);
  usernameInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") runSearch();
  });
});
