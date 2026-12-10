import type { LabProgram } from "./labs";

const makeLab = (lab: Omit<LabProgram, "subject" | "difficulty">): LabProgram => ({
  subject: "computer-networks",
  difficulty: "Core concept",
  ...lab,
});

export const cnCodePrograms: LabProgram[] = [
  makeLab({
    slug: "cn-tcp-file-transfer",
    title: "TCP Client-Server File Transfer",
    seoTitle: "TCP Socket File Transfer in Python",
    part: "Part 2",
    number: "15",
    summary: "Request a file by name and return its contents over a reliable TCP stream.",
    problem:
      "Create a TCP server that listens for a filename and sends back the requested file contents if the file exists. The client sends the request and reads the complete stream. Save both source files in the same folder and place server files inside a `shared` subfolder.",
    language: "Python 3 (server.py + client.py)",
    codeFiles: [
      {
        name: "server.py",
        code: `from pathlib import Path
import socket

HOST = "0.0.0.0"
PORT = 65432
FILES_DIR = Path(__file__).resolve().parent / "shared"
FILES_DIR.mkdir(exist_ok=True)

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
    server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    server.bind((HOST, PORT))
    server.listen()
    print(f"TCP server listening on port {PORT}")

    while True:
        connection, address = server.accept()
        with connection:
            request = bytearray()
            while len(request) <= 255:
                chunk = connection.recv(256 - len(request))
                if not chunk or b"\\n" in chunk:
                    request.extend(chunk)
                    break
                request.extend(chunk)

            filename = bytes(request).split(b"\\n", 1)[0].decode("utf-8", errors="replace").strip()
            if not filename or Path(filename).name != filename or "/" in filename or "\\\\" in filename:
                connection.sendall(b"ERROR: Invalid file name")
            else:
                path = FILES_DIR / filename
                if path.is_file():
                    connection.sendall(path.read_bytes())
                else:
                    connection.sendall(b"ERROR: File not found")
            print(f"Served request from {address}: {filename}")`,
      },
      {
        name: "client.py",
        code: `import socket

HOST = input("Server IP (127.0.0.1 for same computer): ").strip() or "127.0.0.1"
PORT = 65432
filename = input("Enter file name to request: ").strip()

with socket.create_connection((HOST, PORT), timeout=5) as client:
    client.sendall((filename + "\\n").encode("utf-8"))
    client.shutdown(socket.SHUT_WR)

    response = bytearray()
    while True:
        chunk = client.recv(4096)
        if not chunk:
            break
        response.extend(chunk)

print("\\n--- File Content / Server Response ---")
print(response.decode("utf-8", errors="replace"))`,
      },
    ],
    input:
      "Run `python server.py` first. Place a text file such as `notes.txt` in the adjacent `shared` directory. Then run `python client.py`; use 127.0.0.1 on one computer or the server's reachable IP on separate computers.",
    output:
      "Server terminal: `TCP server listening on port 65432` and a request line. Client terminal: the requested file's complete contents, or `ERROR: File not found`.",
    pseudocode: `Server: create TCP socket, bind, listen, and accept a client
Receive one newline-terminated filename
Validate that it is a simple name within the shared directory
Send file bytes or a not-found message, then close the connection
Client: connect, send filename, read until server closes, and display response`,
    explanation: [
      "Start the server so it binds to the chosen IP and TCP port and waits for connections.",
      "The client connects and sends a filename terminated by a newline; then it half-closes its write side.",
      "The server validates the filename and sends the file bytes or a clear error message.",
      "The client reads repeatedly until the server closes the stream, because one `recv` call may not return all data.",
    ],
    complexity: {
      time: "O(F) to read and send a file of F bytes",
      space: "O(F) in this simple file read/send implementation",
    },
    mistakes: [
      "Starting the client before the server is listening.",
      "Assuming one TCP `recv` returns the full file; TCP is a byte stream and may split data across reads.",
      "Using a different host or port in the client and server.",
      "Placing the requested file outside the server's `shared` folder.",
    ],
    applications: [
      "Transfer reports or configuration files reliably between a client and a server.",
      "Build a simple local file service for a controlled lab network.",
    ],
    manualFigure: {
      src: "/images/cn-manual/manual-page-38.webp",
      alt: "The manual's TCP client and server source-code screenshots with client and server algorithm steps.",
      caption: "TCP file transfer code from the manual",
      page: 38,
    },
    viva: [
      {
        question: "What does TCP provide to an application?",
        answer: "It provides a reliable, ordered byte stream between endpoints.",
      },
      { question: "Which socket type is used for TCP?", answer: "`SOCK_STREAM`." },
      {
        question: "What do `bind`, `listen`, and `accept` do on a server?",
        answer:
          "They associate the socket with an address, mark it as a listener, and accept an incoming connection.",
      },
      {
        question: "What does the client use to establish a TCP connection?",
        answer: "It calls `connect` or a helper such as Python's `socket.create_connection`.",
      },
      {
        question: "Why does the client read in a loop?",
        answer:
          "TCP does not preserve application message boundaries, so one `recv` may contain only part of the file.",
      },
      {
        question: "What does `sendall` do?",
        answer:
          "It continues sending until all supplied bytes are handed to the socket or an error occurs.",
      },
      {
        question: "Why does the client call `shutdown(SHUT_WR)`?",
        answer:
          "It signals that the client has finished sending its request while still allowing it to receive the response.",
      },
      {
        question: "What is the purpose of the port number?",
        answer: "It identifies the destination application endpoint on a host.",
      },
      {
        question: "How does TCP detect data corruption?",
        answer: "TCP uses checksums and retransmission mechanisms to deliver reliable data.",
      },
      {
        question: "Why does the sample restrict requested filenames?",
        answer:
          "It keeps requests inside the intended shared folder instead of allowing arbitrary path access.",
      },
    ],
  }),
  makeLab({
    slug: "cn-udp-file-transfer",
    title: "UDP Client-Server File Transfer",
    seoTitle: "UDP Socket File Transfer in Python",
    part: "Part 2",
    number: "16",
    summary: "Request a small file by name using UDP datagrams and return its contents.",
    problem:
      "Create a UDP server that receives a filename datagram and replies with the file contents if present. The client sends one request and waits for one response datagram. This teaching example limits files to one datagram; UDP does not guarantee delivery, ordering, or retransmission.",
    language: "Python 3 (server.py + client.py)",
    codeFiles: [
      {
        name: "server.py",
        code: `from pathlib import Path
import socket

HOST = "0.0.0.0"
PORT = 5005
MAX_DATAGRAM = 60000
FILES_DIR = Path(__file__).resolve().parent / "shared"
FILES_DIR.mkdir(exist_ok=True)

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server:
    server.bind((HOST, PORT))
    print(f"UDP server listening on port {PORT}")

    while True:
        request, client_address = server.recvfrom(1024)
        filename = request.decode("utf-8", errors="replace").strip()

        if not filename or Path(filename).name != filename or "/" in filename or "\\\\" in filename:
            response = b"ERROR: Invalid file name"
        else:
            path = FILES_DIR / filename
            if not path.is_file():
                response = b"ERROR: File not found"
            else:
                data = path.read_bytes()
                response = data if len(data) <= MAX_DATAGRAM else b"ERROR: File exceeds one-datagram limit"

        server.sendto(response, client_address)
        print(f"Replied to {client_address}: {filename}")`,
      },
      {
        name: "client.py",
        code: `import socket

HOST = input("Server IP (127.0.0.1 for same computer): ").strip() or "127.0.0.1"
PORT = 5005
filename = input("Enter file name to request: ").strip()

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client:
    client.settimeout(5)
    client.sendto(filename.encode("utf-8"), (HOST, PORT))
    try:
        response, server_address = client.recvfrom(60000)
        print(f"\\nResponse from {server_address}:")
        print(response.decode("utf-8", errors="replace"))
    except socket.timeout:
        print("No response received before timeout")`,
      },
    ],
    input:
      "Run `python server.py` first and place a small text file in its `shared` directory. Run `python client.py` and request that filename. For separate computers, enter the server's reachable IP.",
    output:
      "The client prints the file contents or a server error. If no datagram arrives within five seconds, it reports a timeout; the client can retry manually.",
    pseudocode: `Server: bind a UDP socket and wait for a filename datagram
Validate the requested name and locate it in the shared directory
Send file bytes or an error as one datagram
Client: send filename, wait with timeout, and display the response`,
    explanation: [
      "Start the UDP server, which binds a datagram socket and waits for client requests.",
      "The client sends the filename as a single UDP datagram to the server address and port.",
      "The server validates the name and returns the file contents or an error in one datagram.",
      "The client uses a timeout so it does not wait forever if the request or response is lost.",
    ],
    complexity: {
      time: "O(F) for a file of F bytes",
      space: "O(F) while reading one file into memory",
    },
    mistakes: [
      "Assuming UDP guarantees delivery or retransmits lost packets.",
      "Using different port numbers on the client and server.",
      "Trying to return a file larger than the one-datagram limit.",
      "Running the client before the server is bound to the port.",
    ],
    applications: [
      "Demonstrate lightweight request/response messaging in a local lab.",
      "Compare datagram delivery with TCP when discussing DNS and real-time traffic; production file transfer needs reliability and framing.",
    ],
    manualFigure: {
      src: "/images/cn-manual/manual-page-39.webp",
      alt: "The manual's UDP client and server code sections and socket algorithm steps.",
      caption: "UDP client-server program from the manual",
      page: 39,
    },
    viva: [
      {
        question: "What does UDP provide?",
        answer:
          "UDP provides connectionless datagram delivery without built-in reliability or ordering.",
      },
      { question: "Which socket type is used for UDP?", answer: "`SOCK_DGRAM`." },
      {
        question: "Which calls send and receive UDP datagrams in Python?",
        answer:
          "`sendto` sends a datagram and `recvfrom` receives a datagram and its sender address.",
      },
      {
        question: "Does UDP guarantee that a file datagram arrives?",
        answer: "No. UDP does not guarantee delivery, ordering, or retransmission.",
      },
      {
        question: "Why does the client set a timeout?",
        answer:
          "It prevents waiting indefinitely if a datagram is lost or the server is unavailable.",
      },
      {
        question: "Can UDP preserve application message boundaries?",
        answer: "Yes. Each received datagram is a separate message, subject to its maximum size.",
      },
      {
        question: "Why is this sample limited to a small file?",
        answer:
          "A large file may exceed the UDP payload limit or be fragmented; real transfer needs chunking, sequencing, and recovery.",
      },
      {
        question: "Does UDP use ports?",
        answer: "Yes. UDP port numbers direct datagrams to application endpoints.",
      },
      {
        question: "Name an application commonly using UDP.",
        answer:
          "DNS often uses UDP for ordinary queries, though it may also use TCP in specific cases.",
      },
      {
        question: "When is TCP preferable to UDP for file transfer?",
        answer:
          "TCP is preferable when the application needs reliable, ordered delivery without implementing those mechanisms itself.",
      },
    ],
  }),
  makeLab({
    slug: "cn-crc-ccitt-error-detection",
    title: "CRC-CCITT Error Detection",
    seoTitle: "CRC-CCITT Error Detection Program in C",
    part: "Part 2",
    number: "17",
    summary: "Compute a 16-bit polynomial remainder, append it, and check a received bit string.",
    problem:
      "Implement modulo-2 polynomial division using XOR. Append 16 zeros to a binary message, divide by the CRC-CCITT generator polynomial, append the 16-bit remainder, then divide a received codeword to check whether its remainder is zero. This educational version uses direct polynomial division with zero initialization; CRC variants may use different reflection and initial/final XOR rules.",
    language: "C",
    code: `#include <stdio.h>
#include <string.h>

#define MAX_BITS 512

static int is_binary(const char *text) {
    if (*text == '\\0') return 0;
    for (size_t i = 0; text[i] != '\\0'; ++i)
        if (text[i] != '0' && text[i] != '1') return 0;
    return 1;
}

static void divide_xor(char *work, const char *generator, size_t work_len, size_t gen_len) {
    for (size_t i = 0; i + gen_len <= work_len; ++i) {
        if (work[i] == '1') {
            for (size_t j = 0; j < gen_len; ++j)
                work[i + j] = (work[i + j] == generator[j]) ? '0' : '1';
        }
    }
}

int main(void) {
    char generator[32], message[MAX_BITS], work[MAX_BITS], codeword[MAX_BITS];
    char received[MAX_BITS];
    size_t gen_len, msg_len, work_len, received_len;

    printf("Generator polynomial bits (CRC-CCITT: 10001000000100001): ");
    if (scanf("%31s", generator) != 1 || !is_binary(generator)) return 1;
    gen_len = strlen(generator);
    if (gen_len < 2 || generator[0] != '1') {
        puts("Invalid generator polynomial.");
        return 1;
    }

    printf("Message bits: ");
    if (scanf("%511s", message) != 1 || !is_binary(message)) return 1;
    msg_len = strlen(message);
    if (msg_len + gen_len >= MAX_BITS) {
        puts("Message is too long for this program.");
        return 1;
    }

    work_len = msg_len + gen_len - 1;
    memcpy(work, message, msg_len);
    memset(work + msg_len, '0', gen_len - 1);
    work[work_len] = '\\0';
    divide_xor(work, generator, work_len, gen_len);

    memcpy(codeword, message, msg_len);
    memcpy(codeword + msg_len, work + msg_len, gen_len - 1);
    codeword[work_len] = '\\0';
    printf("CRC remainder: %.*s\\n", (int)(gen_len - 1), work + msg_len);
    printf("Transmitted codeword: %s\\n", codeword);

    printf("Received codeword bits: ");
    if (scanf("%511s", received) != 1 || !is_binary(received)) return 1;
    received_len = strlen(received);
    if (received_len < gen_len) {
        puts("Received codeword is shorter than the generator.");
        return 1;
    }
    divide_xor(received, generator, received_len, gen_len);

    int error = 0;
    for (size_t i = received_len - gen_len + 1; i < received_len; ++i)
        if (received[i] != '0') error = 1;

    puts(error ? "Error detected: remainder is non-zero." : "No error detected: remainder is zero.");
    return 0;
}`,
    input:
      "Enter generator `10001000000100001` for the degree-16 CRC-CCITT polynomial, enter a binary message, then enter the transmitted codeword unchanged to see the no-error result. Change one received bit to demonstrate detection.",
    output:
      "The program prints the 16-bit remainder and transmitted codeword. An unchanged codeword produces a zero remainder; a changed bit usually produces a non-zero remainder and an error message.",
    pseudocode: `Read and validate generator polynomial and message bits
Append generator-degree zeros to the message
Perform modulo-2 division with XOR
Append the remainder to form the transmitted codeword
Divide the received codeword by the same generator
Report an error if the final remainder is non-zero`,
    explanation: [
      "Represent the generator polynomial as a binary string beginning and ending with 1.",
      "Append degree(generator) zeros to the message before division.",
      "At each leading 1, XOR the aligned generator bits with the working message.",
      "Append the final remainder to the original message; the receiver repeats division and checks for a zero remainder.",
    ],
    complexity: {
      time: "O(nm) for message length n and generator length m",
      space: "O(n + m) working bits",
    },
    mistakes: [
      "Appending the wrong number of zeros; it must be generator length minus one.",
      "Using ordinary subtraction instead of XOR modulo-2 division.",
      "Checking the sent message instead of the received codeword.",
      "Calling every CRC-CCITT variant identical; initialization, reflection, and final XOR parameters vary.",
    ],
    applications: [
      "Detect accidental transmission errors in frames and storage blocks.",
      "Check file or packet integrity where retransmission or higher-layer recovery is available.",
    ],
    manualFigure: {
      src: "/images/cn-manual/manual-page-41.webp",
      alt: "The manual's CRC-CCITT explanation and C source code for XOR-based polynomial division.",
      caption: "CRC generator polynomial and C program",
      page: 41,
    },
    viva: [
      { question: "What does CRC stand for?", answer: "Cyclic Redundancy Check." },
      {
        question: "What is CRC used for?",
        answer: "It detects accidental changes to data using polynomial division over bits.",
      },
      {
        question: "What arithmetic operation is used in modulo-2 division?",
        answer: "XOR, which is equivalent to addition and subtraction modulo 2.",
      },
      {
        question: "Why append zeros before computing the remainder?",
        answer:
          "The message is multiplied by x to the generator degree before polynomial division.",
      },
      {
        question: "How many zeros are appended?",
        answer: "The generator polynomial's degree, which is one less than its bit-string length.",
      },
      {
        question: "What does a zero remainder at the receiver indicate?",
        answer:
          "No error was detected by this CRC check; it does not prove that corruption is impossible.",
      },
      {
        question: "Can CRC correct an error?",
        answer: "No. CRC detects many errors but does not itself locate and correct them.",
      },
      {
        question: "What is the degree of the CRC-CCITT generator?",
        answer: "16, so the remainder is 16 bits for the generator shown.",
      },
      {
        question: "Why can CRC variants with the same polynomial differ?",
        answer:
          "They may use different initial register values, bit reflection, and final XOR values.",
      },
      {
        question: "What kinds of errors can a CRC detect?",
        answer:
          "Detection depends on the polynomial; CRCs detect many common burst errors and other bit-error patterns.",
      },
    ],
  }),
];
