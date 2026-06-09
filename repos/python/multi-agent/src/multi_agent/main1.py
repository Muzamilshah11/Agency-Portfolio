from crewai import Agent, Task, Crew, Process, LLM, Flow
from crewai.knowledge.source.string_knowledge_source import JSONKnowledgeSource

class TestKnowledgeSource(Flow):

        # Create a JSON knowledge source
        json_source = JSONKnowledgeSource(
            file_paths=["resume.json"]
        )
        # Create an LLM with a temperature of 0 to ensure deterministic outputs
        llm = LLM(model="gemini/gemin-2.0-flash")

        # Create an agent with the knowledge store
        agent = Agent(
            role="About User",
            goal="You know everything about the user.",
            backstory="""You are a master at understanding people and their preferences.""",
            verbose=True,
            allow_delegation=False,
            llm=llm,
        )
        task = Task(
            description="Answer the following questions about the user: {question}",
            expected_output="An answer to the question.",
            agent=agent,
        )

        crew = Crew(
            agents=[agent],
            tasks=[task],
            verbose=True,
            process=Process.sequential,
            knowledge_sources=[json_source], # Enable knowledge by adding the sources here. You can also add more sources to the sources list.
            embedder_config= {
                  "provider" : "google",
                  "config": {
                        "model": "models/text-embedding=004",
                        "api_key": "AIzaSyA8skHAkvMSf5vMqzaAaYFLX-Ar0BD0g-I",
                  }
            }
        )

# def kickoff():
#     obj = TestKnowledgeSource()
#     result = obj.kickoff()
    




# result = crew.kickoff(inputs={"question": "What city does John live in and how old is he?"})

