from crewai.project import CrewBase, agent, task,crew
from crewai import Agent, Task, Process, Crew
@CrewBase
class BlogLayoutCrew:
    """ Crew Base Class"""
    agents_config = 'config/agents.yaml'
    tasks_config = 'config/tasks.yaml'

    @agent
    def blog_layout_writer(self) ->Agent:
        return Agent(
            config=self.agents_config['blog_layout_writer']
        )
    
    @agent
    def blog_layout_checker(self) ->Agent:
        """This agent just verifing the Blog layout writer generated blog post outline"""
        return Agent(
            config=self.agents_config['blog_layout_checker']
        )

    @task
    def write_blog_layout(self) -> Task:
        return Task(
            config=self.tasks_config['write_blog_layout'],   
        ) 
    @task
    def check_blog_layout(self) -> Task:
        
        return Task(
            config=self.tasks_config['check_blog_layout'],   
        )

   
    @crew
    def crew(self) -> Crew:
        """Creates the  Crew for the Blog Layout Agent/Task"""
        return Crew(
            agents=self.agents,
            tasks=self.tasks,
            process=Process.sequential,
            verbose=True
        )