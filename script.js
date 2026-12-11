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
        this.tail.next = newNode;
        this.tail = newNode;
        this.length++;
    }
    prepend(value) {
        const newNode = { value: value, next: null };
        newNode.next = this.head;
        this.head = newNode;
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
}

const linkedList1 = new LinkedList(10);
linkedList1.append(5);
linkedList1.append(16);
linkedList1.prepend(1);
// linkedList1.insert(44, 9);
linkedList1.insert(2, 99);
let list = linkedList1.printList();
console.log(list);