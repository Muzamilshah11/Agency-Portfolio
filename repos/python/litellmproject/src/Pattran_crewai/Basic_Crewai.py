from crewai.flow.flow import Flow, start, listen

# In CrewAI, we use "decorators" to tell our program which function to start with
# and which functions should follow. Think of decorators like traffic signs,
# guiding the flow of our program in the right order.

# Let's create a flow by defining a class that inherits from Flow.
# We'll mark the first function with @start() to show where our flow begins.
# Then, we use @listen(previous_function) to tell the program which function
# should run after the previous one finishes.

class SimpleFlow(Flow):
    @start()  # This is our starting point.
    def task_one(self):
        print("Function number 1: This is the start.")

    @listen(task_one)  # This function runs right after task_one.
    def task_two(self):
        print("Function number 2: Now we're moving on.")

    @listen(task_two)  # This function runs right after task_two.
    def task_three(self):
        print("Function number 3: Finishing up.")
        print("Flow working End! See you next time!")

# The run_project function creates an instance of our flow and starts it.
def run_project():
    flow = SimpleFlow()  # Create an instance of our flow
    flow.kickoff()       # Start the flow execution

# To run the project, simply call:
# run_project()

# For more details, check out the CrewAI Flows documentation:
# https://docs.crewai.com/concepts/flows
