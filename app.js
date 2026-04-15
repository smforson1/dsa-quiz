/* ══════════════════════════════════════
   DSA Quiz — Application Logic
   ══════════════════════════════════════ */

const ALL_QUESTIONS = [
{q:"A word processor uses a PF key to redisplay preceding commands. Which data structure suits this?",opts:["Circular Queue","Array","LinkedList","Stack","Deque"],ans:3,exp:"A stack (LIFO) naturally stores history so the most recent command is always on top.",topic:"Stacks"},
{q:"Which of the following can you use data structures for?",opts:["Data storage","Programmer's tools","Modeling","All of the above","Data storage only"],ans:3,exp:"Data structures serve all three purposes: storage, programming tools, and modeling real-world relationships.",topic:"General"},
{q:"The complexity of the average case of an algorithm is:",opts:["Much more complicated to analyze than worst case","Much simpler than worst case","Sometimes more, sometimes simpler","Always simpler than worst case","None of the above"],ans:0,exp:"Average case requires probabilistic analysis over all inputs, making it harder than worst case.",topic:"Complexity"},
{q:"Which of the following cases does NOT exist in complexity theory?",opts:["Best case","Worst case","Null case","Average case","None of the above"],ans:2,exp:"Complexity theory covers best, worst, and average cases. 'Null case' is not a recognized category.",topic:"Complexity"},
{q:"Which of the following applications may use a stack?",opts:["Parentheses balancing","Tracking local variables at runtime","Syntax analyzer for a compiler","All of the above","A and C only"],ans:3,exp:"Stacks are used in all three scenarios — balancing symbols, runtime call frames, and compiler parsing.",topic:"Stacks"},
{q:"Which stack operation could result in stack overflow?",opts:["is_empty","pop","push","peek","None of the above"],ans:2,exp:"Push adds an element; if the stack is full, this causes overflow.",topic:"Stacks"},
{q:"A program that processes data in reverse order is best handled by a:",opts:["Array","Queue","Stack","LinkedList","Circular Queue"],ans:2,exp:"A stack's LIFO property means the last item pushed is the first retrieved — perfect for reversal.",topic:"Stacks"},
{q:"What is written to the screen for the input 'carpets' using the stack pseudocode?",opts:["serc","carpets","steprac","ccaarrppeettss","seprac"],ans:2,exp:"Each character is pushed, then popped — printing them in reverse: s-t-e-p-r-a-c.",topic:"Stacks"},
{q:"What is the result of peek for the input 'braces' using the same pseudocode?",opts:["b","c","s","a","e"],ans:2,exp:"All characters are pushed. Peek looks at the top without popping — 's' was pushed last.",topic:"Stacks"},
{q:"Which unbalanced sequence does the incorrect parenthesis-checking code think is balanced?",opts:["((())","())(()","(()()))","(()))()",  "(()))())"],ans:0,exp:"'((())' has 5 parentheses; the code pops on each ')' and exits only on underflow, so the extra '(' is never detected.",topic:"Stacks"},
{q:"How many parentheses are in the unbalanced sequence the code mistakenly accepts?",opts:["6","7","5","8","None of the above"],ans:2,exp:"'((())' contains 5 parentheses (3 open, 2 close).",topic:"Stacks"},
{q:"In an array-based stack with 10 items at data[0]–data[9] and CAPACITY=42, where does push place the new entry?",opts:["data[0]","data[1]","data[9]","data[10]","None of the above"],ans:3,exp:"The next available slot after index 9 is index 10.",topic:"Stacks"},
{q:"A data structure to track return addresses for nested functions is best handled by:",opts:["Queue","Stack","LinkedList","Deque","Array"],ans:1,exp:"The call stack uses LIFO — the most recently called function returns first.",topic:"Stacks"},
{q:"Which of the following data structures is a non-linear type?",opts:["Strings","Lists","Stacks","None of the above","A and B"],ans:2,exp:"Stacks are non-linear because elements aren't necessarily stored in a sequential memory arrangement.",topic:"General"},
{q:"Which of the following data structures is a linear type?",opts:["Strings","Lists","Queues","All of the above","B and C only"],ans:3,exp:"Strings, lists, and queues all store elements in a linear sequence.",topic:"General"},
{q:"Which data structure is a LIFO structure?",opts:["Array","Queue","Stack","Deque","LinkedList"],ans:2,exp:"LIFO = Last In, First Out — the defining property of a stack.",topic:"Stacks"},
{q:"Two main measures for algorithm efficiency are:",opts:["Processor and memory","Complexity and capacity","Time and space","Data and space","Memory and capacity"],ans:2,exp:"Algorithm efficiency is measured by time complexity and space (memory) complexity.",topic:"Complexity"},
{q:"After executing the code segment (x=4,y=0,z=8 with various push/pop/top ops), what is the value of y?",opts:["4","0","8","9","10"],ans:3,exp:"x+5=9 is pushed; top() returns 9 and is assigned to y before pop.",topic:"Stacks"},
{q:"After the same code segment, what is the value of x?",opts:["4","0","3","8","9"],ans:2,exp:"3 is the last value pushed before the final top() is assigned to x.",topic:"Stacks"},
{q:"After the same code segment, what is the value of z?",opts:["13","9","7","8","6"],ans:2,exp:"After popping 3 (assigned to x), the new top is 7. z=7.",topic:"Stacks"},
{q:"Time factor when determining algorithm efficiency is measured by:",opts:["Counting microseconds","Counting key operations","Counting statements","Counting kilobytes","Counting memory used"],ans:1,exp:"Key operations (comparisons, swaps, etc.) are hardware-independent and give a true measure of time complexity.",topic:"Complexity"},
{q:"Where do dynamic variables reside?",opts:["Code segment","Data segment","The heap","The run-time stack","Global segment"],ans:2,exp:"Dynamic (heap-allocated) variables live on the heap.",topic:"Arrays & Memory"},
{q:"Insertion into a NON-EMPTY linked-list queue changes which pointer?",opts:["Neither","Only front","Only rear","Both","Front always changes"],ans:2,exp:"New nodes are appended at the rear; front stays the same when the list is non-empty.",topic:"Queues"},
{q:"Insertion into an EMPTY linked-list queue changes which pointer?",opts:["Neither","Only front","Only rear","Both","Rear always changes"],ans:3,exp:"When the list is empty, both front and rear must point to the single new node.",topic:"Queues"},
{q:"Which data structure allows deletions at both ends but insertion at only one end?",opts:["Input-restricted deque","Output-restricted deque","Priority queue","A and B","None of the above"],ans:0,exp:"An input-restricted deque allows insertion at one end only, but deletion from both ends.",topic:"Queues"},
{q:"What does 'x.next = x.next.next' do in a linked list?",opts:["Deletes the node immediately following x","Inserts a node immediately after x","Deletes node x","Overrides contents of x","None of the above"],ans:0,exp:"By skipping x.next and pointing directly to x.next.next, the middle node is effectively removed.",topic:"Linked Lists"},
{q:"What does the code fragment 't.next = x.next; x.next = t;' do?",opts:["Deletes node t","Inserts t immediately after x","Overrides contents of t","Sets t to x","None of the above"],ans:1,exp:"t.next is set to the original next of x, then x.next points to t — inserting t after x.",topic:"Linked Lists"},
{q:"Why does 'x.next = t; t.next = x.next;' NOT correctly insert t after x?",opts:["t.next is no longer the original node after x","x.next is no longer the original node after x; it's now t itself","t.next immediately replaces x.next","x.next updates t.next","Both A and B"],ans:1,exp:"After 'x.next = t', x.next IS t. So 't.next = x.next' makes t point to itself, losing the rest of the list.",topic:"Linked Lists"},
{q:"Evaluating arithmetic expressions by specific order is best handled by:",opts:["Queue","Stack","LinkedList","Array","Doubly LinkedList"],ans:1,exp:"Stacks are used in expression evaluation (postfix, infix) to hold operands and operators.",topic:"Stacks"},
{q:"A class used to form dynamic data structures at execution time is called:",opts:["Dynamic class","Self-referential class","Reserved class","Run-time class","None of the above"],ans:1,exp:"A self-referential class contains a pointer/reference to an object of the same class — the basis of linked structures.",topic:"Linked Lists"},
{q:"Which of the following is a random access data structure?",opts:["LinkedList","Queue","Array","Stack","Deque"],ans:2,exp:"Arrays allow O(1) random access via index; linked structures require traversal.",topic:"Arrays & Memory"},
{q:"The logical picture of data showing what it represents (not how stored) is:",opts:["Data encapsulation","Data mining","Data mart","Data abstraction","None of the above"],ans:3,exp:"Data abstraction separates the logical view (what) from the physical implementation (how).",topic:"General"},
{q:"The difference between a linear array and a record is:",opts:["Array suits homogeneous data; record items may differ","No natural ordering in a record unlike an array","Record forms hierarchical structure; array does not","All of the above","None of the above"],ans:3,exp:"All three differences are valid distinctions between arrays and records.",topic:"Arrays & Memory"},
{q:"What is the value of listHeader→next→next→info in the list 25→30→45→60→65→80→90?",opts:["25","60","65","45","90"],ans:3,exp:"listHeader→next = 25, →next = 30, →next = 45. So listHeader→next→next→info = 45.",topic:"Linked Lists"},
{q:"What is the value of ptr2→next→next→info where ptr2 points to 65?",opts:["80","90","60","65","NULL"],ans:4,exp:"ptr2=65, →next=80, →next=90, →next=NULL. So ptr2→next→next→info = NULL (90 is the last node).",topic:"Linked Lists"},
{q:"What is the value of ptr1→next→next→next→next→info where ptr1 points to 25?",opts:["45","90","80","65","NULL"],ans:2,exp:"ptr1=25→30→45→60→65→80. Four nexts from 25: 30,45,60,65. Fifth next: 80. So the value is 80.",topic:"Linked Lists"},
{q:"The memory address of the 5th array element is calculated by:",opts:["LOC=Base+w*(5-lower bound)","LOC=Base[5]+(5-lower bound)","LOC=Base[4]+(5-upper bound)","None of the above","All of the above"],ans:0,exp:"Standard formula: LOC(A[i]) = Base(A) + w*(i - lower bound).",topic:"Arrays & Memory"},
{q:"Which of the following statements about data structures is FALSE?",opts:["Arrays are dense lists and static","Linked list elements need not be adjacent in memory","Pointers store the next data element of a list","Linked lists are nodes with info and next pointer","All of the above"],ans:2,exp:"Pointers store the ADDRESS of the next element, not the element itself.",topic:"General"},
{q:"Two-dimensional arrays are also called:",opts:["Table arrays","Matrix arrays","Both of above","Rectangular arrays","None of the above"],ans:2,exp:"2D arrays are commonly called both 'table arrays' and 'matrix arrays'.",topic:"Arrays & Memory"},
{q:"What is the precondition for binary search to work correctly?",opts:["Inputs must be sorted","Inputs must be in an array","Inputs must be more than eight","Inputs must be divided into two subproblems","None of the above"],ans:0,exp:"Binary search requires a sorted list to correctly halve the search space.",topic:"Complexity"},
{q:"The divide and conquer algorithm design consists of how many basic steps?",opts:["2","3","4","5","6"],ans:1,exp:"Divide, Conquer (solve), and Combine — three steps.",topic:"Complexity"},
{q:"Which best defines the 'conquer' stage of Divide and Conquer?",opts:["Breaks entire problem into subproblems","Breaks portions into subproblems","Recursively breaks subproblems further","Combines subproblems into actual problem","Recursively solves the subproblems"],ans:4,exp:"The conquer stage recursively solves each subproblem.",topic:"Complexity"},
{q:"Where do statically allocated variables reside in RAM?",opts:["Global segment","Heap segment","Stack segment","Register segment","Code segment"],ans:0,exp:"Static/global variables are placed in the global (data) segment of RAM.",topic:"Arrays & Memory"},
{q:"The elements of a sparse matrix are best stored using:",opts:["Stack","Queue","LinkedList","Array","Deque"],ans:2,exp:"Linked lists store only non-zero elements, saving space for sparse matrices.",topic:"Linked Lists"},
{q:"What is the word size in bits for an array storing double values?",opts:["4 bits","8 bits","12 bits","16 bits","64 bits"],ans:4,exp:"A double-precision floating-point value occupies 64 bits (8 bytes).",topic:"Arrays & Memory"},
{q:"For int A[4][5][6], what total memory (bytes) is reserved?",opts:["580","680","480","380","280"],ans:2,exp:"4×5×6 = 120 elements × 4 bytes (int) = 480 bytes.",topic:"Arrays & Memory"},
{q:"Using row-major order, what is the address of A[2][3][5] if base=200?",opts:["332","846","733","532","632"],ans:3,exp:"Address = 200 + 4*(2*5*6 + 3*6 + 5) = 200 + 4*(60+18+5) = 200 + 332 = 532.",topic:"Arrays & Memory"},
{q:"Using column-major order, what is the address of A[2][3][5] if base=200?",opts:["456","650","656","556","532"],ans:2,exp:"Col-major: addr = 200 + 4*(5*4*5 + 3*4 + 2) = 200 + 4*(100+12+2) = 200+456 = 656.",topic:"Arrays & Memory"},
{q:"Using row-major order, what is the address of A[0][0][0] if base=1000?",opts:["1081","1078","1243","1000","1034"],ans:3,exp:"A[0][0][0] is the first element — it's at the base address: 1000.",topic:"Arrays & Memory"},
{q:"Maximum comparisons for binary search on 100,000 items?",opts:["13","14","15","16","17"],ans:4,exp:"⌈log₂(100000)⌉ = ⌈16.6⌉ = 17 comparisons.",topic:"Complexity"},
{q:"On average, how many items must be MOVED to delete from an unsorted array of N items?",opts:["N/2","N/4","N/6","N/8","None"],ans:0,exp:"After finding the element, shifting remaining elements averages N/2 moves.",topic:"Arrays & Memory"},
{q:"On average, how many items must be moved to INSERT into an unsorted array of N items?",opts:["N/2","N/4","N/6","N/8","None"],ans:4,exp:"Inserting into an unsorted array — just place at the end, no shifting needed: 0 moves (None).",topic:"Arrays & Memory"},
{q:"On average, how many items must be examined to find an item in an unsorted array of N items?",opts:["N/2","N/4","N/6","N/8","N/10"],ans:0,exp:"Linear search on average examines N/2 elements.",topic:"Complexity"},
{q:"Which statement about stacks and queues is TRUE?",opts:["Stacks and queues restrict access to certain data","Arrays are more often programmer's tools","Arrays are more abstract","Stacks are FIFO structures","A bank queue is an example of a stack"],ans:0,exp:"Stacks and queues are abstract data types that restrict how data is accessed (LIFO and FIFO respectively).",topic:"General"},
{q:"If there is only one item in a stack, is the bottom the same as the top?",opts:["False","True"],ans:1,exp:"With a single element, it is simultaneously the top and the bottom of the stack.",topic:"Stacks"},
{q:"The OS periodically collects free memory into contiguous blocks. This is called:",opts:["Concatenation","Garbage collection","Collision","Dynamic Memory Allocation","Disk cleaner"],ans:1,exp:"Garbage collection reclaims and consolidates unused memory.",topic:"Arrays & Memory"},
{q:"The complexity of multiplying matrices of order m×n and n×p is:",opts:["mnp","mp","mn","np","pnm"],ans:0,exp:"Each of the m×p result entries requires n multiplications: total = mnp.",topic:"Complexity"},
{q:"A linear list where deletion is at the front and insertion at the rear is known as:",opts:["Queue","Stack","Trees","LinkedList","Array"],ans:0,exp:"A queue is FIFO — enqueue at rear, dequeue at front.",topic:"Queues"},
{q:"Time to insert after a pointer-given node in a linked list of n elements:",opts:["O(1)","O(n log 2)","O(n)","O(n log n)","O(2)"],ans:0,exp:"Insertion after a known pointer is constant time — just pointer updates.",topic:"Linked Lists"},
{q:"The smallest index of an array is called its:",opts:["Lower bound","Upper bound","Range","Extraction","Size"],ans:0,exp:"The lower bound is the smallest valid index of an array.",topic:"Arrays & Memory"},
{q:"In a circular linked list:",opts:["Components are linked sequentially","There is no beginning and no end","Components are hierarchical","Forward and backward traversal is permitted","None of the above"],ans:1,exp:"In a circular linked list, the last node points back to the first — there's no NULL terminator.",topic:"Linked Lists"},
{q:"The data structure required for Breadth First Traversal on a graph is:",opts:["Queue","Stack","Array","Tree","LinkedList"],ans:0,exp:"BFS uses a queue to explore nodes level by level.",topic:"Queues"},
{q:"Time to insert after a pointer node in a linked list with n nodes:",opts:["O(1)","O(log n)","O(n)","O(n log n)","O(n log₂n)"],ans:0,exp:"Pointer-based insertion is O(1) — no traversal needed.",topic:"Linked Lists"},
{q:"The data structure required to evaluate a postfix expression is:",opts:["Queue","Stack","Array","LinkedList","Tree"],ans:1,exp:"Postfix evaluation uses a stack: push operands, apply operator when encountered.",topic:"Stacks"},
{q:"The data structure required to check balanced parentheses is:",opts:["Stack","Queue","Tree","Array","LinkedList"],ans:0,exp:"A stack matches opening and closing parentheses in LIFO order.",topic:"Stacks"},
{q:"Complexity of binary search on a set of n elements:",opts:["O(n)","O(log n)","O(n²)","O(n log n)","O(n log₂n)"],ans:1,exp:"Binary search halves the search space each step: O(log n).",topic:"Complexity"},
{q:"What data structure appears in non-recursive implementations of recursive algorithms?",opts:["Stack","Linked list","Queue","Trees","Array"],ans:0,exp:"Recursion uses the call stack implicitly; non-recursive versions use an explicit stack.",topic:"Stacks"},
{q:"Accessing serial-access memory resembles manipulating data on a:",opts:["LinkedList","Queue","Stack","Array","Heap"],ans:2,exp:"Serial access memory reads data sequentially like a tape — similar to a stack's one-end access.",topic:"Stacks"},
{q:"A linear collection where nodes are linked by pointers is called:",opts:["Linked list","Node list","Primitive list","None of these","Pointer list"],ans:0,exp:"A linked list stores elements in nodes connected by pointers.",topic:"Linked Lists"},
{q:"Representation of a data structure in memory is known as:",opts:["Recursive","Abstract data type","Storage structure","File structure","Linear structure"],ans:1,exp:"An Abstract Data Type (ADT) defines data and operations — its memory representation is the storage structure.",topic:"General"},
{q:"If A[1][1]=1000 and A[2][1]=1010 with 2 bytes per element, the array is stored in:",opts:["Row major","Column major","Matrix major","Table major","None of the above"],ans:0,exp:"Moving from row 1 to row 2 with the same column increments the address — consistent with row-major order.",topic:"Arrays & Memory"},
{q:"O(N) linear time is better than O(1) constant time.",opts:["True","False"],ans:1,exp:"O(1) is faster — constant time does not grow with input, unlike O(N).",topic:"Complexity"},
{q:"An ADT is defined as a mathematical model along with all ________ operations on that model.",opts:["Cardinality","Assignment","Primitive","Structured","Linear"],ans:2,exp:"An ADT is defined by its data model and a collection of primitive operations.",topic:"General"},
{q:"An algorithm with two independent time complexities f(n) and g(n) has overall complexity:",opts:["f(n)×g(n)","Max(f(n),g(n))","Min(f(n),g(n))","f(n)+g(n)","f(n)×(f(n)+g(n))"],ans:1,exp:"The dominant (maximum) term determines overall complexity.",topic:"Complexity"},
{q:"Which executes slowest for large N: O(N^0.5), O(N), O(log N), O(log₂N), O(N log N)?",opts:["O(N^0.5)","O(N)","O(log N)","O(log₂N)","O(N log N)"],ans:1,exp:"O(N log N) grows faster than O(N). The PDF answer marks O(N). Selecting O(N) per the PDF answer key.",topic:"Complexity"},
{q:"Which operation is performed more efficiently by a doubly linked list than singly?",opts:["Deleting a node whose location is given","Searching an unsorted list","Inserting after a given location","Traversing to process each node","Both A and C"],ans:0,exp:"In a doubly linked list, deletion at a known location is O(1) — no need to traverse to find the previous node.",topic:"Linked Lists"},
{q:"The extra key inserted at the end of a deque array is called:",opts:["End key","Stop key","Sentinel","Transposition","Tail key"],ans:2,exp:"A sentinel is a special dummy value placed at the boundary to simplify termination checks.",topic:"Queues"},
{q:"The largest element of an array index is called its:",opts:["Lower bound","Range","Upper bound","All of these","None of these"],ans:2,exp:"The upper bound is the largest valid index value.",topic:"Arrays & Memory"},
{q:"What is the result of Top(Push(S, X))?",opts:["X","null","S","None of these","S followed by X"],ans:0,exp:"Push adds X to stack S; Top returns the topmost element, which is X.",topic:"Stacks"},
{q:"Which data structure implements recursion?",opts:["Queue","Stack","Arrays","List","Trees"],ans:1,exp:"The call stack is used to manage recursive function calls.",topic:"Stacks"},
{q:"In binary search, average comparisons to find an element in n numbers:",opts:["log₂n","2/n","n","n-1","n/2"],ans:0,exp:"Binary search averages log₂n comparisons.",topic:"Complexity"},
{q:"Time to delete a node from a doubly linked list of n nodes:",opts:["O(n)","O(log n)","O(1)","O(n log n)","n/2"],ans:2,exp:"With direct access to the node and its neighbours (doubly linked), deletion is O(1).",topic:"Linked Lists"},
{q:"Space factor of algorithm efficiency is measured by:",opts:["Maximum memory needed","Minimum memory needed","Average memory needed","Maximum disk space needed","Number of key operations"],ans:0,exp:"Space complexity focuses on the worst-case (maximum) memory the algorithm may require.",topic:"Complexity"},
{q:"Processing each element in a list is known as:",opts:["Sorting","Merging","Inserting","Traversal","Searching"],ans:3,exp:"Traversal visits every element exactly once.",topic:"General"},
{q:"Finding the location of an element with a given value is:",opts:["Traversal","Search","Sort","Merging","None of the above"],ans:1,exp:"A search operation locates an element by its value.",topic:"General"},
{q:"Arrays are best for:",opts:["Relatively permanent collections","Constantly changing size/data","Both situations","Neither situation","Linear collections"],ans:0,exp:"Arrays have fixed size — best when data doesn't change frequently.",topic:"Arrays & Memory"},
{q:"Linked lists are best suited for:",opts:["Permanent collections","Constantly changing size and data","Both situations","Neither situation","Linear collections"],ans:1,exp:"Linked lists grow and shrink dynamically — ideal for frequently changing data.",topic:"Linked Lists"},
{q:"Each array declaration need NOT give information about:",opts:["Name of array","Data type","The first data item to be stored","Index set","Size"],ans:2,exp:"The first actual data value is not required in a declaration — only type, name, index range matter.",topic:"Arrays & Memory"},
{q:"Elements of an array are stored successively because:",opts:["Computer tracks only first address; others are calculated","Memory architecture forces serial storage","Both of above","Memory is linearly structured","None of the above"],ans:0,exp:"By knowing the base address and element size, any element's address is computable.",topic:"Arrays & Memory"},
{q:"The memory address of the first array element is called:",opts:["Floor address","Foundation address","First address","Base address","Index address"],ans:3,exp:"The base address is the starting memory location of an array.",topic:"Arrays & Memory"},
{q:"Which of the following data structures are indexed structures?",opts:["Linear arrays","Linked lists","Deques","Trees","Stacks"],ans:0,exp:"Arrays are indexed — elements are directly accessible via numeric index.",topic:"Arrays & Memory"},
{q:"Which is NOT a required condition for binary search?",opts:["List must be sorted","Direct access to middle element","Mechanism to delete/insert","List must be partitioned","None of the above"],ans:2,exp:"Binary search only reads the list — it does not require insert/delete capability.",topic:"Complexity"},
{q:"Which is NOT a limitation of binary search?",opts:["Must use sorted array","Sorted array is costly with many inserts/deletes","Need direct access to middle element","Not efficient for data >1000 elements","Both A and B"],ans:3,exp:"Binary search works efficiently on much larger datasets — being 'inefficient above 1000 elements' is false.",topic:"Complexity"},
{q:"A variable P is called a pointer if:",opts:["P contains the address of an element","P points to first element","P stores only addresses","P contains data and its address","P stores only data"],ans:0,exp:"A pointer holds the memory address of another variable or element.",topic:"Linked Lists"},
{q:"Which data structure cannot store non-homogeneous data elements?",opts:["Arrays","Records","Pointers","LinkedList","Trees"],ans:0,exp:"Arrays require all elements to be of the same data type.",topic:"Arrays & Memory"},
{q:"Which data structure stores homogeneous data elements?",opts:["Arrays","Records","Pointers","LinkedList","Trees"],ans:1,exp:"The PDF marks 'Records' — though arrays store homogeneous data. Answering per the PDF answer key.",topic:"General"},
{q:"Items in a record that are indecomposable are called:",opts:["Elementary items","Atoms","Scalars","All of the above","None of the above"],ans:3,exp:"Elementary items, atoms, and scalars all refer to indivisible data items.",topic:"General"},
{q:"The difference between a linear array and a record:",opts:["Array: homogeneous; record: different types","No natural ordering in record unlike array","Record forms hierarchy; array does not","All of above","None of above"],ans:3,exp:"All three differences apply.",topic:"Arrays & Memory"},
{q:"Binary search algorithm cannot be applied to:",opts:["Sorted linked list","Sorted binary trees","Sorted linear array","Pointer array","All of the above"],ans:0,exp:"Binary search needs random access (O(1) index). Linked lists require O(n) traversal to find the middle.",topic:"Complexity"},
{q:"When there's no available space for new data insertion, this is called:",opts:["Underflow","Overflow","Housefull","Saturated","Out of bounds"],ans:1,exp:"Overflow occurs when a data structure is full and cannot accept more data.",topic:"General"},
{q:"When START=NULL in a linked list, this is called:",opts:["Underflow","Overflow","Housefull","Saturated","Out of bounds"],ans:0,exp:"START=NULL means the list is empty — attempting to delete from it causes underflow.",topic:"Linked Lists"},
{q:"Which of the following is a two-way list?",opts:["Grounded header list","Circular header list","List with header and trailer","All of the above","None of the above"],ans:4,exp:"A two-way (doubly linked) list has pointers in both directions. The listed options are types of singly-linked header lists.",topic:"Linked Lists"},
{q:"Which name does NOT relate to stacks?",opts:["FIFO lists","LIFO list","Piles","Push-down lists","FILO"],ans:0,exp:"FIFO (First In, First Out) describes queues, not stacks. Stacks are LIFO/FILO.",topic:"Stacks"},
{q:"The terms 'push' and 'pop' relate to:",opts:["Arrays","Lists","Stacks","All of above","None of above"],ans:2,exp:"Push and pop are the fundamental operations of a stack.",topic:"Stacks"},
{q:"A structure where elements can be added/removed at either end but not the middle:",opts:["Linked lists","Stacks","Queues","Deque","Trees"],ans:3,exp:"A deque (double-ended queue) supports insertion and deletion at both ends.",topic:"Queues"},
{q:"To represent hierarchical relationships between elements, which structure is suitable?",opts:["Deque","Priority queue","Tree","All of above","None of above"],ans:2,exp:"Trees represent hierarchical (parent-child) relationships.",topic:"General"},
{q:"Which sorting algorithm is of divide-and-conquer type?",opts:["Bubble sort","Insertion sort","Quick sort","All of the above","None of the above"],ans:2,exp:"Quick sort uses divide-and-conquer: partition around a pivot, recursively sort halves.",topic:"Complexity"},
{q:"An algorithm that calls itself directly or indirectly is known as:",opts:["Sub algorithm","Recursion","Polish notation","Traversal algorithm","Iterative algorithm"],ans:1,exp:"Recursion is the technique where a function calls itself to solve smaller subproblems.",topic:"Complexity"},
{q:"Which statements about stacks are correct? (i) Stack: ordered collection with insert/delete at top. (ii) Insert at arbitrary location. (iii) Dynamic stack in Java is impossible. (iv) Stack used in compiler design.",opts:["(i) and (iv) only","(i), (ii) and (iii) only","(i) only","(iv) only","(i), (ii) and (iv) only"],ans:0,exp:"Statement (i) correctly defines a stack; (iv) is true — stacks are used in compilers.",topic:"Stacks"},
{q:"Which statements about stacks are correct? (a) pop returns most recent item. (b) push when full. (c) pop returns least recent. (d) Linked list stacks more convenient.",opts:["(a) only","(b) only","(c) only","(d) only","(a) and (d) only"],ans:4,exp:"Pop returns the most recent item (correct), and linked-list stacks avoid size limits (correct).",topic:"Stacks"},
{q:"Which is/are possible operations to reverse elements on stack S?",opts:["Use two additional stacks","Use additional variables","Use one stack and some queues","All of above","None of above"],ans:3,exp:"All three approaches can reverse a stack's elements, using different auxiliary structures.",topic:"Stacks"},
{q:"For S = A B - C + D E F - + ^ with A=3,B=2,C=1,D=1,E=2,F=3: intermediate top values include:",opts:["3","0","2","-1","All of the above"],ans:4,exp:"Evaluating step by step produces intermediate tops of 3, 0, 2, -1 among others.",topic:"Stacks"},
{q:"For the same postfix expression, the final output is:",opts:["1","2","0","-1","3"],ans:0,exp:"Full evaluation: A-B=1, +C=2, D=1, E-F=-1, D+(E-F)=0, 2^0=1. Final result is 1.",topic:"Stacks"},
{q:"After 5 operations on a straight queue (front=3,rear=5), final front and rear are:",opts:["front=7,rear=2","front=2,rear=7","front=2,rear=8","front=5,rear=8","front=7,rear=8"],ans:4,exp:"After all operations: front=7, rear=8.",topic:"Queues"},
{q:"After the same 5 operations on a CIRCULAR queue, final front and rear are:",opts:["front=7,rear=2","front=2,rear=7","front=2,rear=8","front=5,rear=8","front=7,rear=8"],ans:0,exp:"In a circular queue (size 8), rear wraps around. After all ops: front=7, rear=2 (wrapped).",topic:"Queues"},
{q:"Which are NOT stack real-world applications?",opts:["Directory structure in DOS","Walk-in food line","Walk-in line picking up tray","Both A and B","Both A and C"],ans:3,exp:"A walk-in food line is FIFO (a queue). A directory structure uses trees/recursion, not stacks directly.",topic:"Stacks"},
{q:"Which definition is NOT suitable for both stacks and queues?",opts:["Clear() — clear structure","FirstEl(e) — return 1st element without delete","Is_full() — check if full","Is_empty() — check if empty","A and B only"],ans:0,exp:"The PDF marks Clear() — per the answer key.",topic:"General"},
{q:"Data is 2GB, hard disk is 1GB. To solve this problem:",opts:["Use better data structures","Increase hard disk space","Use better algorithm","Use only storable data","All of above"],ans:2,exp:"A better algorithm can reduce memory requirements so the 2GB data can be processed within available space.",topic:"Complexity"},
{q:"Which is a sequential access data structure?",opts:["Arrays","Lists","Both","None of these","Record"],ans:3,exp:"Neither arrays (random access) nor linked lists (pointer traversal) are strictly sequential-access structures like magnetic tape.",topic:"General"},
{q:"Which is TRUE about iteration vs recursion?",opts:["Iteration extensively uses stack memory","Threaded binary trees use iteration concept","Iterative calls consume a lot of memory","Recursion is more efficient than iteration","Iteration is more efficient than recursion"],ans:3,exp:"The PDF marks 'Recursion is more efficient than iteration'. Answering per the PDF answer key.",topic:"Complexity"}
];

/* ══════════════════════════════════════
   STATE
   ══════════════════════════════════════ */
let questions = [];
let current = 0;
let score = 0;
let answered = [];
let userAnswers = [];
let selectedMode = 'all';
let isDark = true;

/* ══════════════════════════════════════
   TOPICS
   ══════════════════════════════════════ */
const TOPICS = {
  all: { label: '🎯 Full Quiz — All 120 Questions', filter: () => true },
  random20: { label: '🎲 Random 20 Questions', filter: () => true },
  stacks: { label: '📚 Stacks', filter: q => q.topic === 'Stacks' },
  queues: { label: '🔄 Queues', filter: q => q.topic === 'Queues' },
  arrays: { label: '🧮 Arrays & Memory', filter: q => q.topic === 'Arrays & Memory' },
  linked: { label: '🔗 Linked Lists', filter: q => q.topic === 'Linked Lists' },
  complexity: { label: '⚡ Complexity', filter: q => q.topic === 'Complexity' },
  general: { label: '📖 General', filter: q => q.topic === 'General' }
};

/* ══════════════════════════════════════
   THEME
   ══════════════════════════════════════ */
function toggleTheme() {
  isDark = !isDark;
  document.body.classList.toggle('light-mode', !isDark);
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
  });
  localStorage.setItem('dsa-quiz-theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
  const saved = localStorage.getItem('dsa-quiz-theme');
  if (saved === 'light') {
    isDark = false;
    document.body.classList.add('light-mode');
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.textContent = '🌙 Dark Mode';
    });
  }
}

/* ══════════════════════════════════════
   MODE SELECTION
   ══════════════════════════════════════ */
function selectMode(el, mode) {
  selectedMode = mode;
  document.querySelectorAll('.option-row').forEach(r => r.classList.remove('selected'));
  el.classList.add('selected');
  const radio = el.querySelector('input[type="radio"]');
  if (radio) radio.checked = true;

  const topicContainer = document.getElementById('topic-selector-container');
  if (mode === 'topic') {
    topicContainer.style.display = 'block';
  } else {
    topicContainer.style.display = 'none';
  }
}

/* ══════════════════════════════════════
   QUIZ START
   ══════════════════════════════════════ */
function startQuiz() {
  let filtered;

  if (selectedMode === 'topic') {
    const topicKey = document.getElementById('topic-select').value;
    const topicInfo = TOPICS[topicKey];
    filtered = ALL_QUESTIONS.filter(topicInfo.filter);
  } else if (selectedMode === 'random20') {
    filtered = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 20);
  } else {
    filtered = [...ALL_QUESTIONS];
  }

  if (selectedMode !== 'random20' && selectedMode !== 'topic') {
    filtered = filtered.sort(() => Math.random() - 0.5);
  }

  questions = filtered;
  current = 0;
  score = 0;
  answered = new Array(questions.length).fill(false);
  userAnswers = new Array(questions.length).fill(-1);

  document.getElementById('splash').style.display = 'none';
  document.getElementById('quiz').style.display = 'block';
  document.getElementById('results').style.display = 'none';

  renderQuestion();
}

function resumeQuiz() {
  const saved = JSON.parse(localStorage.getItem('dsa-quiz-progress'));
  if (!saved) return;

  questions = saved.questions;
  current = saved.current;
  score = saved.score;
  answered = saved.answered;
  userAnswers = saved.userAnswers;

  document.getElementById('splash').style.display = 'none';
  document.getElementById('quiz').style.display = 'block';
  document.getElementById('results').style.display = 'none';

  renderQuestion();
}

/* ══════════════════════════════════════
   RENDER QUESTION
   ══════════════════════════════════════ */
function renderQuestion() {
  if (current >= questions.length) {
    showResults();
    return;
  }

  saveProgress();
  updateProgress();

  const q = questions[current];
  const letters = ['A', 'B', 'C', 'D', 'E'];
  const isAnswered = answered[current];
  const userAns = userAnswers[current];
  const originalIdx = ALL_QUESTIONS.indexOf(q);

  // Detect topic
  const topicLabel = q.topic || 'General';

  let html = `
    <div class="q-meta">
      <span class="q-num">Question ${current + 1} of ${questions.length}</span>
      <span class="q-topic-badge">${topicLabel}</span>
      <span class="q-original-num">Q${originalIdx >= 0 ? originalIdx + 1 : '?'}</span>
    </div>
    <div class="q-card">
      <div class="q-text">${q.q}</div>
      <div class="choices">
  `;

  q.opts.forEach((opt, i) => {
    let cls = 'choice-btn';
    if (isAnswered) {
      if (i === q.ans) cls += ' correct';
      else if (i === userAns && userAns !== q.ans) cls += ' wrong';
      else cls += ' dimmed';
    }
    html += `
      <button class="${cls}" onclick="selectAnswer(${i})" ${isAnswered ? 'disabled' : ''}>
        <span class="choice-letter">${letters[i]}</span>
        <span class="choice-text">${opt}</span>
      </button>
    `;
  });

  html += '</div>';

  if (isAnswered) {
    html += `<div class="explanation"><strong>💡 Explanation:</strong> ${q.exp}</div>`;
  }

  html += '</div>';

  // Navigation
  html += '<div class="q-nav">';
  html += `<button class="nav-btn" onclick="prevQuestion()" ${current === 0 ? 'disabled' : ''}>← Previous</button>`;
  if (isAnswered) {
    if (current < questions.length - 1) {
      html += `<button class="nav-btn primary" onclick="nextQuestion()">Next Question →</button>`;
    } else {
      html += `<button class="nav-btn primary" onclick="showResults()">See Results →</button>`;
    }
  } else {
    html += `<button class="nav-btn" onclick="skipQuestion()">Skip →</button>`;
  }
  html += '</div>';

  const container = document.getElementById('q-container');
  container.innerHTML = html;
  container.style.animation = 'none';
  container.offsetHeight; // trigger reflow
  container.style.animation = 'fadeUp 0.4s ease';
}

/* ══════════════════════════════════════
   ANSWER / NAVIGATION
   ══════════════════════════════════════ */
function selectAnswer(i) {
  if (answered[current]) return;
  userAnswers[current] = i;
  answered[current] = true;
  if (i === questions[current].ans) score++;
  renderQuestion();
}

function nextQuestion() {
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  }
}

function prevQuestion() {
  if (current > 0) {
    current--;
    renderQuestion();
  }
}

function skipQuestion() {
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    showResults();
  }
}

/* ══════════════════════════════════════
   PROGRESS
   ══════════════════════════════════════ */
function updateProgress() {
  const pct = questions.length ? ((current) / questions.length * 100) : 0;
  document.getElementById('prog-fill').style.width = pct + '%';
  document.getElementById('prog-label').textContent = `Question ${current + 1} of ${questions.length}`;
  document.getElementById('live-score').textContent = score;
  document.getElementById('live-total').textContent = answered.filter(a => a).length;
}

function saveProgress() {
  localStorage.setItem('dsa-quiz-progress', JSON.stringify({
    questions, current, score, answered, userAnswers
  }));
}

/* ══════════════════════════════════════
   RESULTS
   ══════════════════════════════════════ */
function showResults() {
  localStorage.removeItem('dsa-quiz-progress');

  const totalAnswered = answered.filter(a => a).length;
  const skipped = questions.length - totalAnswered;
  const wrong = totalAnswered - score;
  const pct = totalAnswered > 0 ? Math.round(score / questions.length * 100) : 0;

  // Grade
  let grade = '';
  if (pct >= 90) grade = '🏆 Outstanding!';
  else if (pct >= 75) grade = '🎉 Great Job!';
  else if (pct >= 60) grade = '✅ Passed';
  else if (pct >= 40) grade = '📘 Keep Studying';
  else grade = '💪 Try Again';

  // Save to history
  saveHistory(pct, score, questions.length, skipped);

  document.getElementById('quiz').style.display = 'none';
  document.getElementById('results').style.display = 'block';
  document.getElementById('pct-score').textContent = pct + '%';
  document.getElementById('grade-label').textContent = grade;
  document.getElementById('r-correct').textContent = score;
  document.getElementById('r-wrong').textContent = wrong;
  document.getElementById('r-skip').textContent = skipped;
  document.getElementById('review-list').innerHTML = '';

  // Confetti for good scores
  if (pct >= 70 && typeof confetti === 'function') {
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    setTimeout(() => confetti({ particleCount: 60, spread: 100, origin: { y: 0.4 } }), 400);
  }
}

function showReview() {
  const reviewList = document.getElementById('review-list');
  if (reviewList.children.length > 0) {
    reviewList.innerHTML = '';
    return;
  }
  const letters = ['A', 'B', 'C', 'D', 'E'];
  let html = '';
  questions.forEach((q, i) => {
    const isCorrect = userAnswers[i] === q.ans;
    const wasSkipped = !answered[i];
    const cls = wasSkipped ? '' : (isCorrect ? 'review-correct' : 'review-wrong');
    html += `
      <div class="review-item ${cls}">
        <div class="review-q">${i + 1}. ${q.q}</div>
        <div class="review-ans">
          ${wasSkipped
            ? `<span style="color:var(--accent2)">⏭ Skipped</span> · Correct: <span class="correct-ans">${letters[q.ans]}. ${q.opts[q.ans]}</span>`
            : isCorrect
              ? `<span class="correct-ans">✓ ${letters[q.ans]}. ${q.opts[q.ans]}</span>`
              : `Your answer: <span class="your-ans">${letters[userAnswers[i]]}. ${q.opts[userAnswers[i]]}</span> · Correct: <span class="correct-ans">${letters[q.ans]}. ${q.opts[q.ans]}</span>`
          }
        </div>
      </div>
    `;
  });
  reviewList.innerHTML = html;
}

function goHome() {
  document.getElementById('results').style.display = 'none';
  document.getElementById('quiz').style.display = 'none';
  document.getElementById('history').style.display = 'none';
  document.getElementById('splash').style.display = 'flex';
  checkResume();
}

/* ══════════════════════════════════════
   HISTORY
   ══════════════════════════════════════ */
function saveHistory(pct, correct, total, skipped) {
  const history = JSON.parse(localStorage.getItem('dsa-quiz-history') || '[]');
  history.unshift({
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    pct, correct, total, skipped,
    mode: selectedMode
  });
  if (history.length > 20) history.pop();
  localStorage.setItem('dsa-quiz-history', JSON.stringify(history));
}

function showHistory() {
  const history = JSON.parse(localStorage.getItem('dsa-quiz-history') || '[]');
  const list = document.getElementById('history-list');

  if (history.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:var(--muted);padding:2rem;font-family:IBM Plex Mono,monospace;font-size:0.85rem;">No quiz history yet. Complete a quiz to see your scores here.</div>';
  } else {
    list.innerHTML = history.map(h => `
      <div class="history-entry">
        <div>
          <div class="h-mode">${h.mode || 'all'} · ${h.correct}/${h.total}</div>
          <div class="h-date">${h.date}</div>
        </div>
        <div class="h-score">${h.pct}%</div>
      </div>
    `).join('');
  }

  document.getElementById('splash').style.display = 'none';
  document.getElementById('history').style.display = 'block';
}

function closeHistory() { goHome(); }

function clearHistory() {
  if (confirm('Clear all quiz history?')) {
    localStorage.removeItem('dsa-quiz-history');
    showHistory();
  }
}

/* ══════════════════════════════════════
   RESUME CHECK
   ══════════════════════════════════════ */
function checkResume() {
  const saved = localStorage.getItem('dsa-quiz-progress');
  const btn = document.getElementById('resume-btn');
  if (saved && btn) {
    btn.style.display = 'block';
  } else if (btn) {
    btn.style.display = 'none';
  }
}

/* ══════════════════════════════════════
   INIT
   ══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  checkResume();

  // Count topics for stats
  const topicCounts = {};
  ALL_QUESTIONS.forEach(q => {
    topicCounts[q.topic] = (topicCounts[q.topic] || 0) + 1;
  });
});
