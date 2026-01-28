public class Stack {
  private int arr[];
  private int top = -1;

  // ------- stack size ------
  // constructor
  Stack(int size) {
    arr = new int[size];
  }

  // --------- insert element in stack ---------
  void push(int n) {
    if (top == arr.length - 1) {
      System.out.println("Stack is full");
    } else {
      arr[++top] = n;
    }
  }

  // --------- delete element from stack ---------
  void pop() {
    if (top == -1) {
      System.out.println("Stack is empty");
    } else {
      arr[top--] = 0;
    }
  }

  // ------------- peek element from stack ---------
  void peek() {
    if (top == -1) {
      System.out.println("Stack is empty");
    } else {
      System.out.println("Peek element is: " + arr[top]);
    }
  }

  // ------------- display element from stack ---------
  void display() {
    if (top == -1) {
      System.out.println("Stack is empty");
    } else {
      System.out.print("Stack elements are: [");
      for (int i = 0; i <= top; i++) {
        System.out.print(arr[i] + " ");
      }
      System.out.println("]");
    }
  }

  //
  public static void main(String[] args) {
    Stack s = new Stack(5);
    s.push(10);
    s.push(5);
    s.push(19);
    s.display();
    s.pop();
    s.display();
    s.peek();
  }
}