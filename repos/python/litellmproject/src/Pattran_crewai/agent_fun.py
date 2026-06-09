# Now we are cerating the Agent that's working if some one enter the city name they generate funfact in a form of txt or jsut resoponse
# Example of Chaining Pattern of Agent.
# Prompt chaining:-- means dividing a large task into many smaller parts, where the output of each part becomes the input for the next part. 

# For example:
# - **Step 1:** Break the question into small parts.
# - **Second Step:** Answer each section separately.
# - **Step 3:** Use the result of each step in the next step.

# This mechanism streamlines and simplifies work with the help of AI.
from crewai.flow.flow import Flow, listen, start
from litellm import completion
import time

# set env
GEMINI_API_KEY = "AIzaSyA8skHAkvMSf5vMqzaAaYFLX-Ar0BD0g-I"

class FunFactAgent(Flow):
    @start()
    def get_city_name(self):
        response = completion(
            model="gemini/gemini-1.5-flash",
            api_key= GEMINI_API_KEY,
            messages= [{"content": "Return any random City name", "role": "user"}], 
            # tools=tools,
        )
        # Add any assertions, here to check response args
        city = response['choices'][0]['message']['content']
        print(city)
        time.sleep(1)  # wait for 1 seconds to avoid hitting the API too frequently
        return city
    
    @listen(get_city_name) 
    def generate_funfact(self,city_name):
        response = completion(
            model="gemini/gemini-1.5-flash",
            api_key= GEMINI_API_KEY,
            messages= [{"content": f"Write aome fun fact about {city_name} city.", "role": "user"}], 
            # tools=tools,
        )
        funfact = response['choices'][0]['message']['content']
        print("This is you below Fucfact Let's Start:--")
        print(funfact)
        print("------END----END------END---------")



def kickoff():
    flow = FunFactAgent()
    flow.kickoff()
    



