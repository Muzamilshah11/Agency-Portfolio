from langgraph.func import enterypoint, task

@task
def task1():
    """Task 1."""
    print("Task 1 executed.")

@task
def task2():
    """Task 2."""
    print("Task 2 executed.")
n


@entrypoint
def flow(input:str):
    """Main flow."""
    print(f"Executing flow with input: {input}")
    test_task1=task1().result()
    test_task2=task2().result()
    return f"Flow execution successful with output {test_task1.output} and output {test_task2.output}"

def kick_chain(input:str):
    flow.invoke(input ="simple input") 