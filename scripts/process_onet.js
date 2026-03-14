const fs = require("fs")
const csv = require("csv-parser")

const occupationDomains = {}
const skillDomains = {}

console.log("Starting O*NET dataset processing...")

/* STEP 1 — Load occupations and map to domains */

function loadOccupations() {
  return new Promise((resolve) => {

    fs.createReadStream("dataset/OccupationData.txt")
      .pipe(csv({ separator: "\t" }))
      .on("data", (row) => {

        const code = row["O*NET-SOC Code"]
        const title = (row["Title"] || "").toLowerCase()

        let domain = "General Technology"

        if (title.includes("data"))
          domain = "Data Science"

        else if (title.includes("software") || title.includes("developer"))
          domain = "Software Development"

        else if (title.includes("network"))
          domain = "Cybersecurity"

        else if (title.includes("cloud"))
          domain = "Cloud Computing"

        else if (title.includes("ai") || title.includes("machine learning"))
          domain = "Artificial Intelligence"

        occupationDomains[code] = domain

      })
      .on("end", () => {

        console.log("Occupations loaded:", Object.keys(occupationDomains).length)
        resolve()

      })

  })
}

/* STEP 2 — Map skills to domains using occupation */

function loadSkills() {
  return new Promise((resolve) => {

    fs.createReadStream("dataset/Skills.txt")
      .pipe(csv({ separator: "\t" }))
      .on("data", (row) => {

        const occupation = row["O*NET-SOC Code"]
        const skillName = row["Element Name"]

        if (!skillName) return

        const domain = occupationDomains[occupation]

        if (!skillDomains[skillName])
          skillDomains[skillName] = new Set()

        if (domain)
          skillDomains[skillName].add(domain)

      })
      .on("end", () => {

        console.log("Skills mapped:", Object.keys(skillDomains).length)
        resolve()

      })

  })
}

/* STEP 3 — Add knowledge skills */

function loadKnowledge() {
  return new Promise((resolve) => {

    fs.createReadStream("dataset/Knowledge.txt")
      .pipe(csv({ separator: "\t" }))
      .on("data", (row) => {

        const occupation = row["O*NET-SOC Code"]
        const knowledge = row["Element Name"]

        if (!knowledge) return

        const domain = occupationDomains[occupation]

        if (!skillDomains[knowledge])
          skillDomains[knowledge] = new Set()

        if (domain)
          skillDomains[knowledge].add(domain)

      })
      .on("end", () => {

        console.log("Knowledge added")
        resolve()

      })

  })
}

/* STEP 4 — Add technology skills */

function loadTechSkills() {
  return new Promise((resolve) => {

    fs.createReadStream("dataset/TechnologySkills.txt")
      .pipe(csv({ separator: "\t" }))
      .on("data", (row) => {

        const tech = row["Example"]

        if (!tech) return

        if (!skillDomains[tech])
          skillDomains[tech] = new Set()

        skillDomains[tech].add("Software Development")

      })
      .on("end", () => {

        console.log("Technology skills added")
        resolve()

      })

  })
}

/* STEP 5 — Generate final JSON */

function generateDataset() {

  const finalSkills = []

  for (const skill in skillDomains) {

    finalSkills.push({
      skill: skill,
      domains: Array.from(skillDomains[skill])
    })

  }

  fs.writeFileSync(
    "data/skills.json",
    JSON.stringify(finalSkills, null, 2)
  )

  console.log("✅ skills.json generated with", finalSkills.length, "skills")

}

/* RUN PIPELINE */

async function processDataset() {

  await loadOccupations()

  await loadSkills()

  await loadKnowledge()

  await loadTechSkills()

  generateDataset()

}

processDataset()