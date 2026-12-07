
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const myProfile: CohortMember = {
  name: "Tut Gatluak Chol",
  location: "Kalobeyei Refugee Camp, Turkana West, Kenya",
  goals: [
    "Become a professional Full Stack Software Engineer",
    "Develop useful web applications",
    "Build digital health and nutrition systems",
    "Support NGOs and government health programmes through technology"
  ],
  githubUrl: "https://github.com/tutgc1991-cpu"
};

function introduce(member: CohortMember): string {
  return `Hello! My name is ${member.name}, and I am from ${member.location}. My goals are to ${member.goals.join(", ")}. My GitHub profile is ${member.githubUrl}.`;
}

console.log(introduce(myProfile));
