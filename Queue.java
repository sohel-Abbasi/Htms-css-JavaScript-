public class Queue {
  private int arr[];
  private int front = -1;
  private int rear = -1;

  // ------- queue size ------
  Queue(int size) {
    arr = new int[size];
  }

  // --------- enqueue element in queue ---------
  void enqueue(int n) {
    if (rear == arr.length - 1) {
      System.out.println("Queue is full");
    } else {
      arr[++rear] = n;
    }
  }

  // --------- dequeue element from queue ---------
  void dequeue() {
    if (front == rear) {
      System.out.println("Queue is empty");
    } else {
      arr[++front] = 0;
    }
  }

  // ------------- peek element from queue ---------
  void peek() {
    if (front == rear) {
      System.out.println("Queue is empty");
    } else {
      System.out.println("Peek element is: " + arr[front + 1]);
    }
  }

  // ------------- display element from queue ---------
  void display() {
    if (front == rear) {
      System.out.println("Queue is empty");
    } else {
      System.out.print("Queue elements are: [");
      for (int i = front + 1; i <= rear; i++) {
        System.out.print(arr[i] + " ");
      }
      System.out.println("]");
    }
  }

  public static void main(String[] args) {
    Queue q = new Queue(5);
    q.enqueue(10);
    q.enqueue(5);
    q.enqueue(19);
    q.display();
    q.dequeue();
    q.display();
    q.peek();

  }
}
