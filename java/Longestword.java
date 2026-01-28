public record Longestword() {
  public static void main(String[] args) {
    String s = "Hello ji kaise ho app kya laluyadav";
    String w = "";
    s += " ";
    String longest = "";
    for (int i = 0; i < s.length(); i++) {
      char c = s.charAt(i);

      if (c != ' ') {
        w += c;
      } else {
        if (w.length() > longest.length()) {
          longest = w;
        }
        w = "";
      }
    }
    System.out.println("Longest word is : " + longest);

  }
}
