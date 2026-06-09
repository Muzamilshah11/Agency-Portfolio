from crewai import LLM, Agent, Crew, Process, Task
from dotenv import load_dotenv
import os

# Load API key from environment variables
load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

# Initialize the LLM
llm = LLM(model="gemini/gemini-2.0-flash-exp", api_key=api_key)

researcher = Agent(
    role="Senior Data Researcher on {topic}",
    goal="Uncover cutting-edge developments in {topic}",
    backstory="""You're a seasoned researcher with a knack for uncovering the latest
    developments in {topic}. Known for your ability to find the most relevant
    information and present it in a clear and concise manner.""",
    verbose=True,
    allow_delegation=False,
    llm=llm,
)

research_task = Task(
    description="""
    Conduct thorough research about {topic} in 2024.
    Focus on innovative breakthroughs, industry trends, and key players.
    Format findings with visual markers and categorization.
    """,
    expected_output="""**10 Key Insights** (2024)
    
    🌟 Each bullet starts with relevant emoji
    🔍 Bold headings for quick scanning
    💡 Clear explanations with key stats
    """,
    agent=researcher,
)

reporting_analyst = Agent(
    role="{topic} Reporting Analyst",
    goal="Create visually engaging reports with data-driven insights",
    backstory="""You transform raw data into boardroom-ready reports. Your signature style
    combines analytical depth with magazine-quality presentation.""",
    verbose=True,
    allow_delegation=False,
    llm=llm,
)

reporting_task = Task(
    description="""
    Craft professional report with:
    🎯 Executive summary
    📈 Market analysis
    🔮 Future predictions
    💼 Business implications
    📌 Actionable recommendations
    """,
    expected_output="""# 📑 {topic} 2024 Comprehensive Report

## 🚀 Executive Summary
Brief overview with key highlights...

### 📌 Key Findings
- Insight 1 with **bold metrics**
- Insight 2 with _contextual analysis_

## 📊 Market Analysis
**Market Size (2024):** $XX Billion  
**Growth Rate:** XX% CAGR  

💡 _Key Trend Analysis:_
- Trend 1 with supporting data
- Trend 2 with competitive landscape

## 🏆 Top Innovations
| Technology | Impact | Adoption Rate |
|------------|--------|---------------|
| Tech 1     | High   | 42%           |

## 🔮 2025 Predictions
1. Prediction 1 with rationale
2. Prediction 2 with supporting evidence

## 💼 Strategic Recommendations
✅ **Immediate Actions**  
✅ **Long-term Investments**  

_Report generated: {date}_  
⚠️ Confidential - Internal Use Only  
""",
    agent=reporting_analyst,
    output_file="report.md",
)

crew = Crew(
    agents=[researcher, reporting_analyst],
    tasks=[research_task, reporting_task],
    verbose=True,
    process=Process.sequential,
)

def kickoff():
    crew.kickoff(inputs={"topic": "AI Agents"})
    print("\n✅ Report Generation Complete!")
    print("📁 Output: report.md")
    print("✨ Access the professionally styled report in the current directory")