import pickle

def load_graph(filename: str) -> UndirectedGraph:
    with open(filename, "rb") as f:
        return pickle.load(f)


def q5a(g1: UndirectedGraph) -> None:
    g2 = load_graph("g6.graph")
    if g1.nodes() == g2.nodes():
        print("Nodes pass public test.")
    else:
        print("Nodes fail public test.")
    if {frozenset(e) for e in g1.edges()} == {frozenset(e) for e in g2.edges()}:
        print("Edges pass public test.")
    else:
        print("Edges fail public test.")
    
def create_new_map() -> UndirectedGraph:
    """Create a graph of England."""
    new_map = UndirectedGraph()
    for city in ["Newcastle", "Leeds", "Manchester", "Hull",
                 "Nottingham", "Birmingham", "Cambridge", "Bristol",
                 "London", "Exeter", "Southampton", "Dover"]:
        new_map.add_node(city)
    new_map.add_edge("Manchester", "Leeds")
    new_map.add_edge("Hull", "Leeds")
    new_map.add_edge("Newcastle", "Leeds")
    new_map.add_edge("Manchester", "Birmingham")
    new_map.add_edge("Hull", "Cambridge")
    new_map.add_edge("Cambridge", "London")
    new_map.add_edge("London", "Dover")
    new_map.add_edge("Birmingham", "London")
    new_map.add_edge("Birmingham", "Bristol")
    new_map.add_edge("Bristol", "London")
    new_map.add_edge("Exeter", "Bristol")
    new_map.add_edge("Southampton", "London")
    new_map.add_edge("Nottingham", "Leeds")
    new_map.add_edge("Nottingham", "Birmingham")
    return new_map
