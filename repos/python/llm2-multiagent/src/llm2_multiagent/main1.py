from crewai.flow import Flow, listen, start
from litellm import completion

class MainClass(Flow):
    @start()
    def start_flow(self):
        response = completion(
            model="gemini/gemini-2.0-flash",
            messages=[
                {"content": "how is the founder of Medina? give me response short like one line.",
                "role": "user"}
                ]
        )
        output = response['choices'][0]['message']['content']
        return output

def runlitellm():
    obj = MainClass()
    result = obj.kickoff()
    print(result)