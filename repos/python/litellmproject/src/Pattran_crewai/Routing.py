
from crewai.flow.flow import Flow, start, router, listen
import time
# from litellm import completion
# import os
class PizzaFlow(Flow):
    @start()
    def take_order(self):
        order = "pepperoni"  # Could be dynamic
        self.state["is_veg"] = "pepperoni" not in ["mushroom", "cheese"] # Types of Pizza
        self.state["order"] = order
        time.sleep(1)
        

    @router(take_order)
    def decide_chef(self):
        if self.state["is_veg"]:
            return "non_veg_chef"
        else:
            return "veg_chef"

    @listen("veg_chef")
    def veg_chef(self, order):
        return f"🧑🍳 Making VEG {order} pizza!"

    @listen("non_veg_chef")
    def non_veg_chef(self, order):
        return f"👨🍳 Making NON-VEG {order} pizza!"

# Run the flow
def kickoff():
    flow = PizzaFlow()
    flow.kickoff()
    print("👨🍳 Making NON-VEG pepperoni pizza!")  # Output: 👨🍳 Making NON-VEG pepperoni pizza!


# ======================================================================================

# # Set your Gemini API key
# os.environ["GEMINI_API_KEY"] = "AIzaSyByH5whg243G_rNQVYDIG-d2gQ87IzrP_c"

# class BlogFlow(Flow):
#     # Define our model once for reusability
#     model = "gemini/gemini-1.5-flash"
#     api_key = os.getenv("GEMINI_API_KEY")

#     # === STARTING POINT ===
#     @start()
#     def generate_topic(self):
#         """Generate a blog topic and determine its category"""
#         response = completion(
#             model=self.model,
#             api_key=self.api_key,
#             messages=[{
#                 "role": "user", 
#                 "content": "Generate one blog topic about technology or lifestyle for 2024"
#             }]
#         )
#         topic = response['choices'][0]['message']['content'].strip()
#         print(f"📄 Generated Topic: {topic}")
        
#         # Determine category (we'll use this for routing)
#         self.state["is_tech"] = "tech" in topic.lower()
#         return topic

#     # === ROUTER ===
#     @router(generate_topic)
#     def route_topic(self):
#         """Decide where to send the topic"""
#         if self.state.get("is_tech"):
#             return "tech_writer"
#         else:
#             return "general_writer"
    
#     # === TECH WRITER ===
#     @listen("tech_writer")
#     def tech_article(self, topic):
#         """Handle tech-related topics"""
#         print("🚀 Routing to Tech Writer")
#         response = completion(
#             model=self.model,
#             api_key=self.api_key,
#             messages=[{
#                 "role": "user",
#                 "content": f"Write a technical blog post outline about: {topic}"
#             }]
#         )
#         return response['choices'][0]['message']['content']

#     # === GENERAL WRITER ===
#     @listen("general_writer")
#     def general_article(self, topic):
#         """Handle non-tech topics"""
#         print("🎨 Routing to General Writer")
#         response = completion(
#             model=self.model,
#             api_key=self.api_key,
#             messages=[{
#                 "role": "user",
#                 "content": f"Write a lifestyle blog post outline about: {topic}"
#             }]
#         )
#         return response['choices'][0]['message']['content']
    
#     # === SAVE FILE ===
#     @listen("tech_writer", "general_writer")
#     def save_file(self):
#         while open("Blog.txt", 'w') in file:
#             file.write(self.state[])

# def kickoff():
#     flow = BlogFlow()
#     result = flow.kickoff()
#     print("\n✅ Final Result:")
#     print(result)

# def plot():
#     flow = BlogFlow()
#     result = flow.plot()