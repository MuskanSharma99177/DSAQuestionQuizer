const dsaQuestionBank = [
  { question: "What does DS stand for?", options: ["Data Structure", "Data Set", "Double Set", "Divise Structure"], answer: "Data Structure" },
  { question: "Which data structure follows FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Queue" },
  { question: "Which data structure follows LIFO?", options: ["Queue", "Array", "Stack", "Linked List"], answer: "Stack" },
  { question: "Which data structure is used in recursion?", options: ["Queue", "Stack", "Array", "Tree"], answer: "Stack" },
  { question: "What is the time complexity of accessing an array element?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], answer: "O(1)" },

  { question: "Which is a non-linear data structure?", options: ["Array", "Queue", "Stack", "Tree"], answer: "Tree" },
  { question: "Which data structure uses nodes and pointers?", options: ["Array", "Stack", "Queue", "Linked List"], answer: "Linked List" },
  { question: "Which traversal is Root → Left → Right?", options: ["Inorder", "Preorder", "Postorder", "Level Order"], answer: "Preorder" },
  { question: "Which traversal is Left → Root → Right?", options: ["Preorder", "Postorder", "Inorder", "Level Order"], answer: "Inorder" },
  { question: "Which traversal is Left → Right → Root?", options: ["Inorder", "Preorder", "Postorder", "Level Order"], answer: "Postorder" },

  { question: "Which data structure is best for priority queue?", options: ["Stack", "Queue", "Heap", "Array"], answer: "Heap" },
  { question: "Worst-case time complexity of linear search?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: "O(n)" },
  { question: "Which algorithm finds shortest path?", options: ["DFS", "BFS", "Dijkstra", "Binary Search"], answer: "Dijkstra" },
  { question: "Which sorting algorithm is fastest on average?", options: ["Bubble", "Insertion", "Quick", "Selection"], answer: "Quick" },
  { question: "Which structure allows insertion at both ends?", options: ["Stack", "Queue", "Deque", "Tree"], answer: "Deque" },

  { question: "What is the time complexity of binary search?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], answer: "O(log n)" },
  { question: "Which sorting algorithm uses divide and conquer?", options: ["Bubble", "Selection", "Merge", "Insertion"], answer: "Merge" },
  { question: "Which data structure is used for BFS?", options: ["Stack", "Queue", "Heap", "Tree"], answer: "Queue" },
  { question: "Which data structure is used for DFS?", options: ["Queue", "Stack", "Heap", "Array"], answer: "Stack" },
  { question: "Which graph traversal uses queue?", options: ["DFS", "BFS", "Dijkstra", "Prim"], answer: "BFS" },

  { question: "What is a complete binary tree?", options: ["All nodes have 2 children", "All levels filled", "Last level filled left to right", "Only root exists"], answer: "Last level filled left to right" },
  { question: "Which data structure uses hashing?", options: ["Array", "Stack", "Queue", "Hash Table"], answer: "Hash Table" },
  { question: "Average case time complexity of quick sort?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], answer: "O(n log n)" },
  { question: "Which sorting algorithm is stable?", options: ["Quick", "Heap", "Merge", "Selection"], answer: "Merge" },
  { question: "Which tree has at most two children?", options: ["B-Tree", "Binary Tree", "AVL Tree", "Trie"], answer: "Binary Tree" },

  { question: "What is the height of a single node tree?", options: ["0", "1", "-1", "2"], answer: "0" },
  { question: "Which traversal gives sorted output in BST?", options: ["Preorder", "Inorder", "Postorder", "Level Order"], answer: "Inorder" },
  { question: "Which data structure is used in undo operation?", options: ["Queue", "Stack", "Heap", "Tree"], answer: "Stack" },
  { question: "Which algorithm uses greedy approach?", options: ["Merge Sort", "Dijkstra", "DFS", "Binary Search"], answer: "Dijkstra" },
  { question: "Which sorting algorithm has worst O(n²)?", options: ["Merge", "Heap", "Bubble", "Quick"], answer: "Bubble" },

  { question: "Which data structure is used in level order traversal?", options: ["Stack", "Queue", "Heap", "Array"], answer: "Queue" },
  { question: "What is the best case of linear search?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], answer: "O(1)" },
  { question: "Which algorithm is used in minimum spanning tree?", options: ["Dijkstra", "Prim", "DFS", "BFS"], answer: "Prim" },
  { question: "Which data structure is dynamic?", options: ["Array", "Stack", "Linked List", "Matrix"], answer: "Linked List" },
  { question: "Which operation is not O(1) in stack?", options: ["push", "pop", "peek", "search"], answer: "search" },

  { question: "Which structure stores key-value pairs?", options: ["Stack", "Queue", "Hash Table", "Tree"], answer: "Hash Table" },
  { question: "Which tree is self-balancing?", options: ["Binary Tree", "AVL Tree", "Heap", "Trie"], answer: "AVL Tree" },
  { question: "What is the maximum number of children in binary tree?", options: ["1", "2", "3", "Unlimited"], answer: "2" },
  { question: "Which traversal uses queue internally?", options: ["DFS", "Preorder", "Inorder", "Level Order"], answer: "Level Order" },
  { question: "Which data structure is best for expression evaluation?", options: ["Queue", "Stack", "Heap", "Array"], answer: "Stack" },

  { question: "Which sorting algorithm is in-place?", options: ["Merge", "Quick", "Counting", "Radix"], answer: "Quick" },
  { question: "What is the time complexity of insertion in linked list at head?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], answer: "O(1)" },
  { question: "Which algorithm uses recursion heavily?", options: ["Binary Search", "DFS", "Merge Sort", "All of these"], answer: "All of these" },
  { question: "Which data structure is best for LRU cache?", options: ["Array", "Stack", "Queue", "Hash Map + DLL"], answer: "Hash Map + DLL" },
  { question: "Which algorithm is used for topological sorting?", options: ["DFS", "BFS", "Both DFS and BFS", "Dijkstra"], answer: "Both DFS and BFS" },

  { question: "Which data structure is used to implement recursion internally?", options: ["Queue", "Stack", "Heap", "Tree"], answer: "Stack" },
  { question: "Which sorting algorithm is NOT comparison based?", options: ["Merge Sort", "Quick Sort", "Counting Sort", "Heap Sort"], answer: "Counting Sort" },
  { question: "What is the maximum number of edges in a simple graph with n vertices?", options: ["n", "n(n-1)/2", "n²", "2n"], answer: "n(n-1)/2" },
  { question: "Which data structure is used in implementing BFS for a graph?", options: ["Stack", "Queue", "Array", "Heap"], answer: "Queue" },
  { question: "What is the worst-case time complexity of Quick Sort?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], answer: "O(n²)" },

  { question: "Which data structure supports O(1) insertion and deletion at both ends?", options: ["Array", "Deque", "Stack", "Queue"], answer: "Deque" },
  { question: "Which algorithm is used to detect cycles in a graph?", options: ["DFS", "BFS", "Dijkstra", "Prim"], answer: "DFS" },
  { question: "What is the minimum number of edges in a connected graph?", options: ["n", "n-1", "n+1", "n²"], answer: "n-1" },
  { question: "Which tree is used for implementing dictionaries?", options: ["Binary Tree", "AVL Tree", "Trie", "Heap"], answer: "Trie" },
  { question: "Which data structure is used for backtracking?", options: ["Queue", "Stack", "Heap", "Graph"], answer: "Stack" },

  { question: "Which algorithm is used to find strongly connected components?", options: ["Prim", "Kruskal", "Kosaraju", "Dijkstra"], answer: "Kosaraju" },
  { question: "Which traversal uses recursion or stack?", options: ["BFS", "Level Order", "DFS", "Dijkstra"], answer: "DFS" },
  { question: "What is the best case time complexity of insertion sort?", options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"], answer: "O(n)" },
  { question: "Which data structure is used in function call management?", options: ["Heap", "Queue", "Stack", "Array"], answer: "Stack" },
  { question: "Which algorithm finds minimum spanning tree?", options: ["Dijkstra", "Kruskal", "DFS", "Binary Search"], answer: "Kruskal" },

  { question: "Which tree structure is used in databases?", options: ["Binary Tree", "AVL Tree", "B-Tree", "Heap"], answer: "B-Tree" },
  { question: "Which algorithm uses union-find data structure?", options: ["Dijkstra", "Prim", "Kruskal", "DFS"], answer: "Kruskal" },
  { question: "What is the space complexity of merge sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: "O(n)" },
  { question: "Which data structure is best for implementing BFS in trees?", options: ["Queue", "Stack", "Heap", "Array"], answer: "Queue" },
  { question: "Which sorting algorithm works best for nearly sorted arrays?", options: ["Merge Sort", "Insertion Sort", "Quick Sort", "Heap Sort"], answer: "Insertion Sort" },

  { question: "Which algorithm uses divide and conquer strategy?", options: ["Linear Search", "Binary Search", "DFS", "BFS"], answer: "Binary Search" },
  { question: "Which tree traversal visits nodes level by level?", options: ["Inorder", "Preorder", "Postorder", "Level Order"], answer: "Level Order" },
  { question: "Which data structure is used for adjacency list representation?", options: ["Array", "Linked List", "Stack", "Queue"], answer: "Linked List" },
  { question: "What is the time complexity of heap insertion?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: "O(log n)" },
  { question: "Which algorithm is used to detect negative cycles?", options: ["Dijkstra", "Bellman-Ford", "Prim", "DFS"], answer: "Bellman-Ford" },

  { question: "Which data structure supports priority-based deletion?", options: ["Queue", "Stack", "Heap", "Array"], answer: "Heap" },
  { question: "Which graph traversal guarantees shortest path in unweighted graph?", options: ["DFS", "BFS", "Dijkstra", "Prim"], answer: "BFS" },
  { question: "What is the maximum height of a binary tree with n nodes?", options: ["log n", "n", "n/2", "√n"], answer: "n" },
  { question: "Which algorithm is used in topological sorting of DAG?", options: ["Prim", "Dijkstra", "DFS", "Binary Search"], answer: "DFS" }

];
function selectQuestions(){
    // now we have to take care of the not any index select twice
    //use set
    const data=new Set();
    while(data.size!=5){
        const index=Math.floor(Math.random()*dsaQuestionBank.length);
        data.add(dsaQuestionBank[index]);
    }
    // in the end of the while you have a set of 5 different questions
    return Array.from(data);
    // return set to array
    // or
    // return [...data]
}
const org_ans={};
// taking access of the form
const form = document.getElementById('form');
// select 5 questions
const questions=selectQuestions();
questions.forEach((question,index)=>{
    // create a label
    org_ans[`q${index+1}`]=question['answer'];
    //storing all the original answers of the selected questions
    const div=document.createElement('div');
    div.className='question';
    const para=document.createElement('p');
    para.textContent=`${index+1}. ${question['question']}`
    //add options
    // Now we have to create 4 options
    div.appendChild(para);
    question.options.forEach((value)=>{
        const label = document.createElement('label');
        const input=document.createElement('input');
        input.type="radio";
        input.name=`q${index+1}`;
        input.value=value;
        label.appendChild(input);
        label.appendChild(document.createTextNode(value));
        div.appendChild(label);
        div.appendChild(document.createElement('br'));
    });
     form.appendChild(div); 

});
const button = document.createElement('button');
button.className="btn";
button.innerHTML="Submit";
form.appendChild(button);
form.appendChild(document.createElement('br'));
form.appendChild(document.createElement('br'));
const result= document.createElement('label');
form.appendChild(result);

button.addEventListener('click',(event)=>{
    event.preventDefault();
    const data= new FormData(form);
    let count=0;
    for( let [key,value] of data.entries()){
        if(value===org_ans[key]){
            count++;
        }
    }
    result.innerHTML=`${count} MCQ's are correct out of five`;
    form.reset();
});
