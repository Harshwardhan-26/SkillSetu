import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function POST(req: NextRequest) {

  try {

    const dataPath = path.join(process.cwd(), "data", "skills.json")
    const skills = JSON.parse(fs.readFileSync(dataPath, "utf-8"))

    const detectedTopics: string[] = []
    const domains = new Set<string>()

    // For now simulate extracted syllabus text
    const sampleTopics = [
      "database",
      "machine learning",
      "network",
      "programming",
      "cloud"
    ]

    sampleTopics.forEach(topic => {

      skills.forEach((skill: any) => {

        if (skill.skill.toLowerCase().includes(topic.toLowerCase())) {

          detectedTopics.push(skill.skill)

          skill.domains?.forEach((d: string) => domains.add(d))

        }

      })

    })

    return NextResponse.json({
      detectedTopics: Array.from(new Set(detectedTopics)).slice(0,10),
      domains: Array.from(domains)
    })

  } catch (error) {

    console.error(error)

    return NextResponse.json(
      { error: "Analysis failed" },
      { status: 500 }
    )

  }

}