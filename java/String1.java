public class String1 {

    public static void main(String[] args) {
        String s = "Hello ji kaise ho app kya";
        String w = "";
        int count = 0;
        // count each word
        // for (int i = 0; i < s.length(); i++) {
        // char c = s.charAt(i);
        // if (c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U' || c == 'a' || c
        // == 'e' || c == 'i' || c == 'o'
        // || c == 'u') {
        // System.out.println("Vowels are : " + c);
        // } else {
        // System.out.println("consonat : " + c);
        // }
        // }
        s += " ";
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c != ' ') {
                w += c;

            } else {
                count++;
                System.out.println("word is : " + w);
                w = "";
            }
        }
        System.out.println("count is : " + count);

    }
}