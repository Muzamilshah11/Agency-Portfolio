import random
from typing import Literal, TypeDict
from langgraph.func import entrypoint, task

class RouteInput(TypeDict):
    query: str

class RouteOutput(TypeDict):
    query: str,
    Category: Literal["tuckmall","beepshop", "shoppingMall"]
    response: str


@task
def route_query(input_date:RouteInput)->Literal["tuckshop","beepshop", "shoppingMall"] :
    """ Randomly route the query to a specific handler  """
    Category = Literal["tuckmall","beepshop", "shoppingMall"]
    return random.choice(Category)

@task 
def handle_tuckmall(query: str)-> str:
    """Handle tuckmall related queries"""
    print f" Welcome to Tuckmall handler processing"

@task
def handle_beepshop(query: str)-> str:
    """Handle beepshop related queries"""
    print f"Welcome to BeeP shop handler processing"

@task
def handle_shoppingmall(query: str)-> str:
    """Handle shoppingmall related queries"""
    print f"Welcome to Shopping Mall handler processing"

@entrypoint
def route_workflow(input_data: RouteInput) -> RouteOutput:
    """Route queries to the respective handlers"""
    # Get the route decision
    # Deside the route where will be executed 
    category = route_query(input_data).result()
    # result() by default given him output value
    response = ""
    if category == "tuckmall":
        response = handle_tuckmall(input_data.["query"].result())
    elif category == "beepshop":
        response = handle_beepshop(input_data.["query"].result())
    else:
        response = handle_shoppingmall(input_data.["query"].result())
    return {"query": input_data.query, "Category": category, "response": response}
    
def main():
    # test input data
    inputquery = {"query": "what is the meaning og life?"}

    # Run the WorkFlow
    result = route_workflow.invoke(inputquery)
    print ("OUtput": result)
    
    # print(f"Query: {result['query']}, 
    #         Category: {result['Category']}, 
    #         Response: {result['response']}")
    
    if __init__== "__main__":
        main()