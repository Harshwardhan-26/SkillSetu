const fs = require("fs")

const raw = JSON.parse(fs.readFileSync("./data/skills.json", "utf8"))

const fixed = {}

raw.forEach((item) => {

  const skill = item.skill

  if (!fixed[skill]) {

    fixed[skill] = {
      domains: []
    }

    if (skill.toLowerCase().includes("database"))
      fixed[skill].domains.push("Data Engineering")

    if (skill.toLowerCase().includes("machine"))
      fixed[skill].domains.push("AI Engineering")

    if (skill.toLowerCase().includes("network"))
      fixed[skill].domains.push("Cybersecurity")

    if (skill.toLowerCase().includes("web"))
      fixed[skill].domains.push("Web Development")

    if (fixed[skill].domains.length === 0)
      fixed[skill].domains.push("General Technology")

  }

})

fs.writeFileSync("./data/skills_fixed.json", JSON.stringify(fixed, null, 2))

console.log("✅ skills_fixed.json generated")