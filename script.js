class LinkedList {
    constructor(value) {
        this.head = {
            value: value,
            next: null
        };
        this.tail = this.head;
        this.length = 1;
    }
    append(value) {
        const newNode = { value: value, next: null };
        // We have to take into the consideration the case when the linked list is created and then every node is removed using the remove method, in that case when we are appending a node we will not have any head or tail. So we have to check if the head exists or not, if not then we have to make a head and tail.
        // This above paragraph case needs to be implement in a lot of these methods, do it afterwards.
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.length++;
    }
    prepend(value) {
        const newNode = { value: value, next: null };
        // We have to take into the consideration the case when the linked list is created and then every node is removed using the remove method, in that case when we are prepending a node we will not have any head or tail. So we have to check if the head exists or not, if not then we have to make a head and tail.
        // This above paragraph case needs to be implement in a lot of these methods, do it afterwards.
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;
    }
    printList() {
        const listArray = [];
        let currentNode = this.head;
        while (currentNode !== null) {
            listArray.push(currentNode.value);
            currentNode = currentNode.next;
        }
        return listArray;
        // console.log(listArray);
    }
    insert(index, value) {
        // Check params
        if (index === 0) {
            return this.prepend(value);
        }
        else if (index >= this.length) {
            return this.append(value);
            // We just have to call the append method, but we returned it as well so that the code will be terminated here itself and further Node creation and insertion code should not run.
        }
        const newNode = { value: value, next: null };
        let beforeNode = this.traverseNode(index - 1);
        // Here we made a separate function to traverse to the Node after which the newNode need to be Inserted. We made a separate function for traversal as this same function can be used for deletion as well, and can also be used at other places as well.
        // This function will give us the Node after which the newNode should be inserted OR the node after which the immediate next node should be deleted
        let afterNode = beforeNode.next;
        beforeNode.next = newNode;
        newNode.next = afterNode;
        this.length++;
    }
    traverseNode(ind) {
        let counter = 0;
        let currentNode = this.head;
        while (counter !== ind) {
            currentNode = currentNode.next;
            counter++;
        }
        return currentNode;
    }
    remove(index) {
        if (index < 0 || index >= this.length) {
            return null;
        }
        // else if (index === 0 && this.length === 1) {
        //     this.tail = null;
        //     this.head = null;
        //     this.length--;
        // }
        else if (index === 0) {
            let deletionNode = this.head;
            let afterNode = deletionNode.next;
            deletionNode.next = null;
            this.head = afterNode;
            if (this.length === 1) {
                this.tail = null;
            }
            this.length--;
        }
        // else if (index === this.length - 1) {
        //     // let deletionNode = this.tail;
        //     let beforeNode = this.traverseNode(index - 1);
        //     this.tail = beforeNode;
        //     beforeNode.next = null;
        //     this.length--;
        // }
        else {
            let beforeNode = this.traverseNode(index - 1);
            let deletionNode = beforeNode.next;
            let afterNode = deletionNode.next;
            deletionNode.next = null;
            beforeNode.next = afterNode;
            if (index === this.length - 1) {
                this.tail = beforeNode;
            }
            this.length--;
        }
    }

}

const linkedList1 = new LinkedList(10);
linkedList1.append(5);
linkedList1.append(16);
linkedList1.prepend(1);
// linkedList1.insert(44, 9);
linkedList1.insert(2, 99);
linkedList1.insert(3, 101);
// linkedList1.remove()
let list = linkedList1.printList();
console.log(list);











// // Code by AI (for Remove method)
// remove(index) {
//     if (index < 0 || index >= this.length) {
//         return null;
//     }

//     let deletionNode;

//     if (index === 0) {
//         deletionNode = this.head;
//         this.head = this.head.next;

//         if (this.length === 1) {
//             this.tail = null;
//         }
//     }
//     else {
//         const beforeNode = this.traverseNode(index - 1);
//         deletionNode = beforeNode.next;
//         beforeNode.next = deletionNode.next;

//         if (index === this.length - 1) {
//             this.tail = beforeNode;
//         }
//     }

//     deletionNode.next = null;
//     this.length--;
//     return deletionNode; // Or `return this;` if you prefer method chaining
// }