
from crewai.flow.flow import Flow, start, listen
from litellm import completion  # Replace with your preferred LLM API client

API_KEY = 'AIzaSyA8skHAkvMSf5vMqzaAaYFLX-Ar0BD0g-I'

class TopicOutlineFlow(Flow):
    model = "gemini-1.5-flash"

    @start()
    def generate_topic(self):
        # Prompt the LLM to generate a blog topic.
        response = completion(
            model=self.model,
            api_key = API_KEY,
            messages=[{
                "role": "user",
                "content": "Generate a creative blog topic for 2025."
            }]
        )
        topic = response["choices"][0]["message"]["content"].strip()
        print(f"Generated Topic: {topic}")
        return topic

    @listen(generate_topic)
    def generate_outline(self, topic):
        # Now chain the output by using the topic in a follow-up prompt.
        response = completion(
            model=self.model,
            messages=[{
                "role": "user",
                "content": f"Based on the topic '{topic}', create a detailed outline for a blog post."
            }]
        )
        outline = response["choices"][0]["message"]["content"].strip()
        print("Generated Outline:")
        print(outline)
        return outline

# if __name__ == "__main__":
    def kickoff():
        flow = TopicOutlineFlow()
        final_outline = flow.kickoff()
        print(f"Final Output: {final_outline}")


