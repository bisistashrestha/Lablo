import type { LabProgram } from "./labs";
import { cnCodePrograms } from "./cn-code-programs";

const makeLab = (lab: Omit<LabProgram, "subject" | "difficulty">): LabProgram => ({
  subject: "computer-networks",
  difficulty: "Core concept",
  ...lab,
});

const manualFigure = (page: number, alt: string, caption: string) => ({
  src: `/images/cn-manual/manual-page-${String(page).padStart(2, "0")}.webp`,
  alt,
  caption,
  page,
});

const cnPacketTracerPrograms: LabProgram[] = [
  makeLab({
    slug: "cn-hub-switch-router-basics",
    title: "Hub, Switch, and Router Basics",
    seoTitle: "Hub vs Switch and Router Basics",
    part: "Part 1",
    number: "01",
    summary: "Compare common LAN devices and observe a simple Packet Tracer PDU and ping.",
    problem:
      "Build the manual's small LAN examples with a hub and a switch, send a Simple PDU, and compare how the devices forward traffic. A hub repeats incoming bits to its ports; a switch learns source MAC addresses and forwards frames by destination MAC; a router forwards packets between IP networks using its routing table.",
    language: "Cisco Packet Tracer / IOS",
    code: `# On the PC command prompt
ping <destination-ip>

# On a switch: inspect learned Layer 2 addresses
show mac address-table dynamic

# On a router: inspect Layer 3 interfaces
show ip interface brief`,
    input:
      "Two small Packet Tracer LANs: one connected through a hub and one through a switch. Assign each PC a unique IP address in its LAN subnet before sending a PDU.",
    output:
      "The Simple PDU reaches a host in the same LAN. The switch learns the source MAC address and forwards a unicast frame to the learned destination port; the hub repeats the signal to every port. A router is required to move packets between IP networks.",
    explanation: [
      "Place end devices and one hub or switch, then connect them with the appropriate Ethernet links.",
      "Assign compatible, unique IP addresses and subnet masks to the PCs.",
      "Send a Simple PDU and inspect the event list; also use ping from a PC command prompt.",
      "Compare the switch MAC table with the hub's repeated traffic. Add a router only when testing communication across subnets.",
    ],
    complexity: {
      time: "Switch lookup is typically O(1) average",
      space: "MAC table grows with learned devices",
    },
    mistakes: [
      "Using different subnets without a router or default gateway.",
      "Assuming a hub learns addresses; it repeats bits instead.",
      "Confusing switch MAC forwarding with router IP routing.",
    ],
    applications: [
      "Choose a switch for a modern office LAN that needs efficient frame forwarding.",
      "Use a router to connect separate office subnets or a LAN to an upstream network.",
    ],
    manualFigure: manualFigure(
      2,
      "Manual diagrams comparing PCs connected through a hub and a switch, followed by Packet Tracer device tools.",
      "Hub and switch topologies",
    ),
    viva: [
      {
        question: "At which OSI layer does a hub operate?",
        answer:
          "A hub is a physical-layer device; it repeats bits without examining MAC addresses.",
      },
      {
        question: "How does a switch learn a MAC address?",
        answer: "It records the source MAC address and ingress port from each received frame.",
      },
      {
        question: "What does a switch do with an unknown unicast destination?",
        answer: "It floods the frame within the VLAN, except on the port where it arrived.",
      },
      {
        question: "What is the main difference between a hub and a switch?",
        answer:
          "A hub repeats traffic to all ports, while a switch forwards frames using its MAC table.",
      },
      {
        question: "Which device separates broadcast domains by default?",
        answer:
          "A router separates Layer 3 broadcast domains; VLANs can also divide a switched network into separate broadcast domains.",
      },
      {
        question: "Can two PCs in different IP subnets communicate through a Layer 2 switch alone?",
        answer: "No. They need Layer 3 routing between their subnets.",
      },
      {
        question: "What is a Simple PDU in Packet Tracer?",
        answer: "It is a simulation event that sends a basic test packet between selected devices.",
      },
      {
        question: "What does a MAC address identify?",
        answer: "It identifies a network interface at Layer 2 on the local link.",
      },
      {
        question: "Why do switches reduce unnecessary traffic compared with hubs?",
        answer:
          "After learning addresses, a switch sends a unicast frame only to the destination port.",
      },
      {
        question: "What information does a router use to forward an IP packet?",
        answer:
          "It looks up the destination IP network in its routing table and selects a next hop or exit interface.",
      },
    ],
  }),
  makeLab({
    slug: "cn-router-interface-ip-configuration",
    title: "Router Interface IP Configuration",
    seoTitle: "Configure Router Interface IP Addresses",
    part: "Part 1",
    number: "02",
    summary: "Assign addresses to router interfaces and verify a routed link with ping.",
    problem:
      "Configure the router interfaces shown in the manual topology, bring them up, and verify that hosts can reach their configured gateways and remote host. The address and mask on each interface must belong to the connected subnet.",
    language: "Cisco IOS CLI",
    code: `enable
configure terminal
interface fastethernet0/0
 ip address <interface-ip> <subnet-mask>
 no shutdown
exit
interface fastethernet0/1
 ip address <interface-ip> <subnet-mask>
 no shutdown
end
show ip interface brief
write memory`,
    input:
      "Use the router interface names and subnet addresses shown in the manual's topology. Configure each connected PC with an address in the matching subnet and the router interface as its default gateway.",
    output:
      "The configured interfaces show up/up in `show ip interface brief`. Pings to the local gateway succeed; a remote ping succeeds after all required interfaces and routes are configured.",
    explanation: [
      "Open the router CLI and decline the initial setup dialog if Packet Tracer displays it.",
      "Enter privileged EXEC mode, then global configuration mode.",
      "Select each connected interface, assign its IP address and subnet mask, and issue `no shutdown`.",
      "Verify interface state and addresses, set PC gateways, and ping one hop at a time before testing the remote host.",
    ],
    complexity: {
      time: "O(1) per interface configuration",
      space: "O(1) configuration state per interface",
    },
    mistakes: [
      "Configuring an address from the wrong subnet on an interface.",
      "Forgetting `no shutdown` on an administratively down interface.",
      "Leaving a PC's default gateway blank or pointing it at the wrong interface.",
    ],
    applications: [
      "Bring up a routed link between a branch LAN and a central router.",
      "Troubleshoot a new router installation by validating each interface before testing end-to-end traffic.",
    ],
    manualFigure: manualFigure(
      4,
      "Packet Tracer router topology with two LANs and a command-prompt ping test.",
      "Router addressing topology and ping",
    ),
    viva: [
      {
        question: "Why does every routed interface need an IP address?",
        answer:
          "The IP address identifies that interface in its directly connected Layer 3 subnet.",
      },
      {
        question: "What does `no shutdown` do?",
        answer: "It removes the administrative shutdown state from the interface.",
      },
      {
        question: "What does an `up/up` interface state indicate?",
        answer: "The interface and its line protocol are operational.",
      },
      {
        question: "What is the purpose of the default gateway on a PC?",
        answer: "It is the next hop used when the destination is outside the PC's local subnet.",
      },
      {
        question: "Why must the router interface and PC use compatible subnet masks?",
        answer:
          "They must agree on which addresses are local so the PC can choose between direct delivery and gateway forwarding.",
      },
      {
        question: "Which command summarizes interface addresses and states?",
        answer: "`show ip interface brief`.",
      },
      {
        question: "What does a successful ping to the gateway prove?",
        answer: "It confirms basic IP reachability between the PC and its local router interface.",
      },
      { question: "What does `configure terminal` enter?", answer: "Global configuration mode." },
      {
        question: "What is the difference between running and startup configuration?",
        answer:
          "Running configuration is active in memory; startup configuration is loaded on boot.",
      },
      {
        question: "How do you save the current configuration?",
        answer: "Use `write memory` or `copy running-config startup-config`.",
      },
    ],
  }),
  makeLab({
    slug: "cn-ping-outcome-diagnostics",
    title: "Diagnose Ping Outcomes",
    seoTitle: "Interpret Ping Replies and Network Errors",
    part: "Part 1",
    number: "03",
    summary:
      "Compare reply, unreachable, and timeout results by changing one network condition at a time.",
    problem:
      "This second router-ping variant focuses on interpreting the four outcomes named in the manual. Start with a working path, then change a single condition such as an interface state, destination address, gateway, or route. Exact error wording depends on the device and where the failure occurs.",
    language: "Packet Tracer Command Prompt / IOS",
    code: `PC> ping <destination-ip>

Router# show ip interface brief
Router# show ip route
Router# show arp`,
    input:
      "Use the router topology from the manual. Record the working ping first. Then test: reachable host, missing or incorrect route, silent/unavailable destination, and a repaired path.",
    output:
      "Reply: an ICMP Echo Reply returned. Destination unreachable: a host or router explicitly reported that delivery could not be completed. Request timed out: no reply arrived before the timer expired. Repairing the broken condition restores replies.",
    explanation: [
      "Ping the local gateway, then the remote destination to establish a known-good baseline.",
      "Inspect interface state, IP settings, ARP resolution, and routing entries when a test fails.",
      "Change one condition at a time and note whether the result is an explicit unreachable message or a timeout.",
      "Restore the setting and repeat the ping to confirm the diagnosis.",
    ],
    complexity: { time: "O(k) for k probes", space: "O(1) per probe" },
    mistakes: [
      "Treating a timeout and an explicit unreachable response as identical evidence.",
      "Assuming a ping failure always means the destination is powered off; ICMP may be filtered.",
      "Changing multiple settings at once and losing the cause of the result.",
    ],
    applications: [
      "Triage a campus LAN fault by testing the gateway before a remote server.",
      "Separate routing failures from silent packet filtering during a network outage.",
    ],
    manualFigure: manualFigure(
      5,
      "Manual router interface configuration commands and a Packet Tracer command prompt showing ping results.",
      "Router CLI and ping outcome examples",
    ),
    viva: [
      {
        question: "What does a ping reply show?",
        answer:
          "An ICMP Echo Request reached the destination and an Echo Reply returned to the source.",
      },
      {
        question: "What does `Destination host unreachable` mean?",
        answer:
          "The reporting host or an intermediate router could not deliver the packet and returned an explicit ICMP error.",
      },
      {
        question: "What does `Request timed out` mean?",
        answer: "No matching reply arrived before the probe's timeout expired.",
      },
      {
        question: "Does a timeout prove the destination is down?",
        answer:
          "No. The destination or a firewall may be filtering ICMP, or the return path may be broken.",
      },
      {
        question: "Why ping the default gateway first?",
        answer:
          "It tests the local link and the PC's first routed hop before investigating remote networks.",
      },
      {
        question: "Which command checks for a route to the destination?",
        answer: "`show ip route` on a Cisco router.",
      },
      {
        question: "Which command shows whether the router interface is administratively down?",
        answer: "`show ip interface brief`.",
      },
      {
        question: "What does ARP help diagnose before an IPv4 ping on a LAN?",
        answer: "It resolves the next-hop IPv4 address to a local MAC address.",
      },
      {
        question: "Why should only one fault be introduced at a time?",
        answer:
          "It makes the relationship between the changed condition and the observed ping result clear.",
      },
      {
        question: "Can a ping succeed when an application service is unavailable?",
        answer:
          "Yes. Ping tests ICMP reachability, not whether a particular TCP or UDP service is listening.",
      },
    ],
  }),
  makeLab({
    slug: "cn-dhcp-relay-multiple-lans",
    title: "DHCP Relay for Multiple LANs",
    seoTitle: "Configure DHCP Relay for Multiple LANs",
    part: "Part 1",
    number: "04",
    summary:
      "Serve clients in multiple subnets from a centralized DHCP server through a router relay.",
    problem:
      "Configure a central DHCP server to lease addresses to clients on its local LAN and a remote LAN. A router interface facing the remote clients relays DHCP broadcasts to the server using `ip helper-address`.",
    language: "Cisco Packet Tracer / IOS",
    code: `Router(config)# interface <client-facing-interface>
Router(config-if)# ip helper-address <dhcp-server-ip>
Router(config-if)# no shutdown

Router# show ip interface brief
Router# show ip route`,
    input:
      "Create two routed LANs. Configure the DHCP server's static IP, gateway, and separate scopes with a correct network, mask, default gateway, and address range for each client subnet.",
    output:
      "Clients on both LANs receive an address from the matching DHCP scope. Each lease includes the subnet mask and that LAN's default gateway; remote clients reach the server through the relay interface.",
    pseudocode: `Configure server interface with a static address
Create one DHCP scope per client subnet
Configure router interfaces and enable them
On each remote client-facing interface, set ip helper-address to the server
Set each PC to obtain an address automatically
Verify lease, gateway, and end-to-end connectivity`,
    explanation: [
      "Assign the DHCP server a stable address and configure its default gateway.",
      "Create a distinct address pool for every client subnet; do not include network, broadcast, or reserved addresses.",
      "Route between the client networks and the server network.",
      "On the router interface that receives the remote DHCP broadcasts, configure `ip helper-address` with the server's IP.",
      "Renew each client lease and verify the assigned address, mask, gateway, and server reachability.",
    ],
    complexity: {
      time: "O(1) relay per request",
      space: "O(number of active leases) on the DHCP server",
    },
    mistakes: [
      "Putting `ip helper-address` on the server-facing port instead of the client broadcast ingress interface.",
      "Using the same network scope or gateway for two different LANs.",
      "Forgetting a route between the relay router and the DHCP server.",
    ],
    applications: [
      "Centralize address management for multiple campus buildings or departments.",
      "Serve branch-office clients from a shared DHCP service across routed links.",
    ],
    manualFigure: manualFigure(
      6,
      "Packet Tracer client command prompt with DHCP leases and the multi-LAN relay lab setup.",
      "DHCP client and multi-LAN topology",
    ),
    viva: [
      {
        question: "What does DHCP provide to a client?",
        answer:
          "It can provide an IP address, subnet mask, default gateway, DNS servers, lease time, and other options.",
      },
      {
        question: "Why is a relay needed across routers?",
        answer: "A router does not normally forward a local DHCP broadcast to another subnet.",
      },
      {
        question: "What does `ip helper-address` do?",
        answer:
          "It forwards selected UDP broadcasts, including DHCP requests, from the interface where it is configured to the specified server.",
      },
      {
        question: "On which router interface should the helper address be configured?",
        answer:
          "On the interface that receives the client DHCP broadcast, usually the client LAN gateway interface.",
      },
      {
        question: "Why does each subnet need its own DHCP scope?",
        answer: "Each scope must lease addresses and the correct gateway for its own IP network.",
      },
      {
        question: "Which UDP ports are used by DHCPv4?",
        answer:
          "Client requests use UDP 68 to server UDP 67; replies return from server UDP 67 to client UDP 68.",
      },
      {
        question: "What is a DHCP lease?",
        answer:
          "It is a time-limited assignment of an address and related configuration to a client.",
      },
      {
        question: "Why should the DHCP server usually have a static address?",
        answer: "Clients and relay agents need a stable, known server destination.",
      },
      {
        question: "What information is carried in the DHCP relay's gateway field?",
        answer:
          "The relay agent identifies the client subnet so the server can select the matching address scope.",
      },
      {
        question: "How can you verify the client received the expected settings?",
        answer: "Inspect the client IP configuration and test its gateway and a reachable host.",
      },
    ],
  }),
  makeLab({
    slug: "cn-dns-web-server-lan",
    title: "DNS and Web Server in a LAN",
    seoTitle: "Configure DNS and a Web Server in a LAN",
    part: "Part 1",
    number: "05",
    summary: "Resolve a local domain name to a web server and open its page from LAN clients.",
    problem:
      "Configure a DNS service with an A record for a local website and enable HTTP on a web server. Configure LAN clients with the DNS server address, resolve the name, and load the page by domain name.",
    language: "Cisco Packet Tracer GUI / Command Prompt",
    code: `# From a LAN client
ping <dns-server-ip>
ping portal.lab

# Open the client Web Browser and visit:
http://portal.lab`,
    input:
      "One LAN with a DNS server, a web server, and clients. Give the servers stable addresses, enable DNS and HTTP services, and create an A record mapping the chosen local name to the web server's IP.",
    output:
      "The client resolves `portal.lab` to the web server's address and displays the server's HTTP page. A successful name ping confirms DNS resolution and ICMP reachability; the browser test confirms the HTTP service as well.",
    explanation: [
      "Connect the DNS server, web server, and clients to the same LAN or provide routing between their subnets.",
      "Assign stable IP addresses to the servers and enable the DNS and HTTP services in Packet Tracer.",
      "Add an A record whose address matches the web server; configure each client to use the DNS server.",
      "Test IP reachability, resolve the domain, and then load the site over HTTP in the client browser.",
    ],
    complexity: {
      time: "DNS lookup depends on resolver and cache state",
      space: "O(number of DNS records) for this small server",
    },
    mistakes: [
      "Pointing the A record to the DNS server instead of the web server.",
      "Leaving a client configured with the wrong DNS address.",
      "Using a successful ping as proof that HTTP is working; test the browser too.",
    ],
    applications: [
      "Host an intranet portal for a school or small office.",
      "Practice service discovery in an isolated network before publishing a public DNS record.",
    ],
    manualFigure: manualFigure(
      12,
      "Packet Tracer DNS and HTTP service configuration screens, including an A record and web page settings.",
      "DNS record and HTTP service setup",
    ),
    viva: [
      {
        question: "What does DNS do?",
        answer: "DNS maps domain names to records such as IPv4 addresses in A records.",
      },
      {
        question: "What is an A record?",
        answer: "An A record maps a DNS name to an IPv4 address.",
      },
      {
        question: "Why should the server address be stable?",
        answer: "The DNS record must continue to point to the correct web server address.",
      },
      {
        question: "What DNS server setting does a client need?",
        answer: "The client needs the IP address of a resolver that can answer the requested name.",
      },
      {
        question: "Does pinging a domain test only ICMP?",
        answer:
          "No. The client must first resolve the name, then send ICMP packets to the resulting IP address.",
      },
      { question: "What is the default port for HTTP?", answer: "TCP port 80." },
      {
        question: "How is HTTPS different from HTTP?",
        answer:
          "HTTPS protects HTTP communication with TLS; this lab's basic Packet Tracer service demonstrates HTTP.",
      },
      {
        question: "What is a DNS cache?",
        answer: "It stores recent DNS answers for a limited time to avoid repeated queries.",
      },
      {
        question: "What would happen if the A record points to the wrong IP?",
        answer:
          "The name resolves, but the client contacts the wrong host and the intended web page may not load.",
      },
      {
        question: "Why test the browser after name resolution?",
        answer:
          "It verifies that the HTTP service is enabled and serving a page, not only that DNS and ICMP work.",
      },
    ],
  }),
  makeLab({
    slug: "cn-vlan-trunking",
    title: "VLANs and Trunk Links",
    seoTitle: "Configure VLANs and Trunk Links on Switches",
    part: "Part 1",
    number: "06",
    summary: "Create three VLANs across two switches and verify same-VLAN communication.",
    problem:
      "Build the manual's two-switch, six-PC topology. Create VLANs 10, 20, and 30 on both switches, assign access ports to the correct VLANs, and configure the inter-switch link as a trunk so those VLANs can cross the link.",
    language: "Cisco IOS CLI",
    code: `enable
configure terminal
vlan 10
 name VLAN10
vlan 20
 name VLAN20
vlan 30
 name VLAN30
interface <inter-switch-port>
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
interface <pc-access-port>
 switchport mode access
 switchport access vlan 10
end
show vlan brief
show interfaces trunk`,
    input:
      "Two Cisco 2960 switches and six PCs as pictured in the manual. Assign each PC an IP address in its VLAN's subnet; configure matching VLAN IDs on both switches.",
    output:
      "PCs in the same VLAN communicate across the trunk when their addressing is correct. PCs in different VLANs do not communicate through Layer 2 switching alone; inter-VLAN routing is needed for that.",
    pseudocode: `Create the same VLAN IDs on each switch
Assign each PC-facing port as an access port in its VLAN
Configure the switch-to-switch port as an 802.1Q trunk
Allow the required VLAN IDs on the trunk
Verify VLAN membership and trunk state
Ping between same-VLAN hosts, then test inter-VLAN isolation`,
    explanation: [
      "Create VLANs 10, 20, and 30 on both switches.",
      "Assign each PC-facing switch port to the VLAN shown in the manual topology.",
      "Configure the inter-switch port as a trunk and allow the VLANs that need to cross it.",
      "Verify with `show vlan brief` and `show interfaces trunk`; test same-VLAN reachability.",
    ],
    complexity: {
      time: "O(1) forwarding lookup average",
      space: "MAC table scales with learned devices per VLAN",
    },
    mistakes: [
      "Creating a VLAN on one switch but not the other.",
      "Leaving the inter-switch port in access mode.",
      "Expecting different VLANs to communicate without a Layer 3 gateway.",
    ],
    applications: [
      "Separate student, staff, and guest devices while sharing the same switch infrastructure.",
      "Keep voice, management, and user traffic in distinct broadcast domains.",
    ],
    manualFigure: manualFigure(
      28,
      "Manual Packet Tracer screenshot showing three VLANs across two switches and six PCs.",
      "Two-switch VLAN topology and VLAN membership table",
    ),
    viva: [
      {
        question: "What is a VLAN?",
        answer:
          "A VLAN is a logical Layer 2 broadcast domain configured on switched infrastructure.",
      },
      {
        question: "What is an access port used for?",
        answer: "It carries traffic for one assigned VLAN, typically to an end device.",
      },
      {
        question: "What is a trunk port used for?",
        answer: "It carries traffic for multiple VLANs between network devices using VLAN tags.",
      },
      {
        question: "What is the default purpose of 802.1Q?",
        answer: "It tags Ethernet frames so a trunk can identify their VLAN membership.",
      },
      {
        question: "Do VLANs on two switches need matching IDs?",
        answer:
          "Yes, the VLANs must exist consistently on the switches for same-VLAN connectivity across the trunk.",
      },
      {
        question: "Can hosts in different VLANs communicate through a Layer 2 switch?",
        answer: "Not by switching alone; they need inter-VLAN routing.",
      },
      {
        question: "What does `show vlan brief` display?",
        answer: "VLAN IDs, names, status, and access ports assigned to each VLAN.",
      },
      {
        question: "What does `show interfaces trunk` verify?",
        answer: "It shows trunking ports and the VLANs active or allowed on those trunks.",
      },
      {
        question: "What is the effect of a VLAN on broadcasts?",
        answer:
          "It confines Layer 2 broadcasts to that VLAN, reducing the size of each broadcast domain.",
      },
      {
        question: "Why should only required VLANs be allowed on a trunk?",
        answer: "It limits unnecessary traffic and reduces the VLANs exposed across that link.",
      },
    ],
  }),
  makeLab({
    slug: "cn-telnet-remote-router-access",
    title: "Remote Router Access with Telnet",
    seoTitle: "Access a Router Remotely with Telnet",
    part: "Part 1",
    number: "07",
    summary: "Access the server-room router from an IT-office PC and inspect its status.",
    problem:
      "Use the manual's IT-office-to-server-room topology to test remote CLI access to a router. Configure a management-reachable interface and VTY login, ping the router, open a Telnet session, and inspect connected users and interface status. Telnet is unencrypted; use SSH on real networks.",
    language: "Cisco IOS CLI / Packet Tracer",
    code: `enable
configure terminal
line vty 0 4
 password <lab-password>
 login
 transport input telnet
exit
enable secret <privileged-password>
end

PC> ping <router-ip>
PC> telnet <router-ip>
Router> show users
Router> enable
Router# show ip interface brief`,
    input:
      "One PC in the IT office, a routed path to the server-room router, and a reachable router interface. Set a lab-only VTY password; use separate credentials for privileged EXEC access.",
    output:
      "The PC first receives ping replies, then opens a Telnet session after VTY authentication. `show users` lists the remote line and `show ip interface brief` displays router interfaces.",
    explanation: [
      "Assign IP addresses and gateways to the PC and router interfaces; verify the route between them.",
      "Configure VTY lines with a password and `login`, and configure an enable secret for privileged access.",
      "Ping the router from the IT-office PC, then connect with `telnet <router-ip>`.",
      "Run the status commands and close the remote session with `exit`.",
    ],
    complexity: {
      time: "O(1) to establish a lab session",
      space: "One VTY line per concurrent session",
    },
    mistakes: [
      "Trying Telnet before IP connectivity and routing are working.",
      "Configuring a VTY password without the `login` command.",
      "Using Telnet for real administrative traffic; it sends credentials and data without encryption.",
    ],
    applications: [
      "Demonstrate legacy remote CLI management in an isolated Packet Tracer lab.",
      "In a real office, replace Telnet with SSH and enforce secure credential management.",
    ],
    manualFigure: manualFigure(
      14,
      "Manual CLI setup for VTY lines, followed by a PC Telnet session to the router and status commands.",
      "Telnet remote-access configuration and session",
    ),
    viva: [
      {
        question: "What is Telnet used for?",
        answer: "It provides a remote text-based terminal session over TCP.",
      },
      { question: "Which TCP port does Telnet normally use?", answer: "TCP port 23." },
      {
        question: "What do VTY lines represent?",
        answer: "Virtual terminal lines that accept remote CLI sessions.",
      },
      {
        question: "What does `login` do under VTY configuration?",
        answer: "It requires the configured line password before granting the remote user access.",
      },
      {
        question: "Why configure `enable secret`?",
        answer: "It protects entry to privileged EXEC mode with a separate secret.",
      },
      {
        question: "Why is Telnet unsafe on production networks?",
        answer: "Telnet sends session data, including credentials, without encryption.",
      },
      {
        question: "What secure protocol should replace Telnet for management?",
        answer: "SSH, with strong authentication and trusted host keys.",
      },
      {
        question: "Why ping the router before opening Telnet?",
        answer: "It checks basic IP reachability before diagnosing the TCP management service.",
      },
      {
        question: "What does `show users` display?",
        answer: "It lists active terminal sessions and their lines.",
      },
      {
        question: "How can you verify which router interfaces are up?",
        answer: "Run `show ip interface brief`.",
      },
    ],
  }),
  makeLab({
    slug: "cn-static-and-default-routes",
    title: "Static and Default Routing",
    seoTitle: "Configure Static and Default Routes",
    part: "Part 1",
    number: "08",
    summary: "Route between two LANs with explicit static routes and default routes.",
    problem:
      "Configure the three-router topology in the manual. Add routes on the middle router to reach both LANs, then use default routes on the edge routers to point toward the middle router. The pictured LANs are 10.0.0.0 and 40.0.0.0, with transit links 20.0.0.0 and 30.0.0.0.",
    language: "Cisco IOS CLI",
    code: `# Middle router R2: routes to the remote LANs
R2(config)# ip route 10.0.0.0 255.0.0.0 20.0.0.1
R2(config)# ip route 40.0.0.0 255.0.0.0 30.0.0.2

# Left edge router R1: default toward R2
R1(config)# ip route 0.0.0.0 0.0.0.0 20.0.0.2

# Right edge router R3: default toward R2
R3(config)# ip route 0.0.0.0 0.0.0.0 30.0.0.1

Router# show ip route`,
    input:
      "Use the manual's 10.0.0.0/8 and 40.0.0.0/8 edge LANs and the pictured 20.0.0.0 and 30.0.0.0 transit links. PC addresses shown include 10.0.0.10 and 40.0.0.10.",
    output:
      "The routers show the configured static routes and default route (`S*`) in their routing tables. A ping from 10.0.0.10 to 40.0.0.10 succeeds when interfaces, gateways, and return routes are correct.",
    pseudocode: `On the middle router, add a route to each edge LAN via its adjacent next hop
On each edge router, add a default route toward the middle router
Inspect all routing tables
Ping the remote LAN from an edge host
If packets fail, verify the forward path and the return path`,
    explanation: [
      "Address each router interface and PC as shown in the manual; confirm every link is up.",
      "On the middle router, add a static route to each remote LAN using the adjacent edge-router next hop.",
      "On each edge router, configure a default route toward the middle router.",
      "Check `show ip route`, then ping between the two PCs and verify replies return through a valid route.",
    ],
    complexity: {
      time: "O(1) route installation; lookup uses the routing table",
      space: "O(number of configured routes)",
    },
    mistakes: [
      "Entering the wrong next-hop address or subnet mask.",
      "Configuring a forward route but missing the return route.",
      "Using a default route on the middle router when explicit LAN routes are required by the topology.",
    ],
    applications: [
      "Use static routes in a small branch network with a stable topology.",
      "Use a default route on an edge router to send unknown destinations toward an ISP gateway.",
    ],
    manualFigure: manualFigure(
      9,
      "Three-router topology with two edge LANs and a CLI example of static routes.",
      "Static route topology and route configuration",
    ),
    viva: [
      {
        question: "What is a static route?",
        answer:
          "It is a route manually configured by an administrator rather than learned from a routing protocol.",
      },
      {
        question: "What does `0.0.0.0 0.0.0.0` represent in a route command?",
        answer: "It matches any destination IPv4 network and mask, so it defines a default route.",
      },
      {
        question: "What does the `S*` code mean in a Cisco route table?",
        answer: "It identifies a candidate default static route.",
      },
      {
        question: "What is a next hop?",
        answer: "It is the adjacent router address to which the packet should be forwarded.",
      },
      {
        question: "Why must a route include a subnet mask?",
        answer: "The mask specifies the destination prefix that the route matches.",
      },
      {
        question: "Why can a one-way route still cause ping to fail?",
        answer:
          "The Echo Request may reach the destination, but the Echo Reply needs a return route.",
      },
      {
        question: "What does a router do if no specific route matches but a default exists?",
        answer: "It forwards the packet using the default route's next hop or exit interface.",
      },
      {
        question: "How do you inspect a Cisco router's IPv4 route table?",
        answer: "Use `show ip route`.",
      },
      {
        question: "When are static routes suitable?",
        answer:
          "They work well in small or stable networks where the routes are few and change infrequently.",
      },
      {
        question: "What is one drawback of manually maintained routes?",
        answer: "Administrators must update them when the topology or reachable networks change.",
      },
    ],
  }),
  makeLab({
    slug: "cn-ospf-routing",
    title: "Configure OSPF Routing",
    seoTitle: "Configure OSPF Routing in Cisco Packet Tracer",
    part: "Part 1",
    number: "09",
    summary: "Enable OSPF on a three-router topology and verify learned routes and neighbors.",
    problem:
      "Configure OSPF on all three routers in the manual topology. Advertise each router's connected LAN and transit networks in area 0, then verify neighbor relationships, learned routes, and end-to-end connectivity.",
    language: "Cisco IOS CLI",
    code: `enable
configure terminal
router ospf 1
 router-id <unique-router-id>
 network <connected-network> <wildcard-mask> area 0
 network <another-connected-network> <wildcard-mask> area 0
end
show ip ospf neighbor
show ip route ospf
show ip protocols`,
    input:
      "Three routers with unique, working interface addresses. For each router, advertise every connected LAN and transit prefix with the correct wildcard mask in the same OSPF area.",
    output:
      "OSPF neighbors reach the FULL state on the shared links. `show ip route ospf` lists remote routes marked with O, and pings between the remote PCs receive replies.",
    pseudocode: `Assign IP addresses and enable all router interfaces
Start one OSPF process on each router
Advertise each connected prefix in the selected area
Wait for neighbor adjacencies to form
Inspect OSPF neighbors and learned routes
Test end-to-end host reachability`,
    explanation: [
      "Configure IP addresses and `no shutdown` on all interfaces; confirm direct neighbors are reachable.",
      "Enable OSPF with a process ID on each router. Process IDs are locally significant.",
      "Advertise the connected network prefixes with matching wildcard masks and area IDs.",
      "Verify neighbors with `show ip ospf neighbor`, routes with `show ip route ospf`, and connectivity with ping.",
    ],
    complexity: {
      time: "SPF computation is O((V + E) log V) with a binary heap",
      space: "O(V + E) link-state database and graph",
    },
    mistakes: [
      "Using a subnet mask instead of a wildcard mask in the OSPF network statement.",
      "Advertising a network that does not match the router interface address.",
      "Using mismatched area IDs or duplicate router IDs on adjacent routers.",
    ],
    applications: [
      "Route across a campus or enterprise network with several routers.",
      "Provide dynamic route updates when a link or network changes in a multi-router topology.",
    ],
    manualFigure: manualFigure(
      18,
      "Three-router OSPF topology with LANs at both ends and configuration notes for area 0.",
      "OSPF topology and network setup",
    ),
    viva: [
      {
        question: "What type of routing protocol is OSPF?",
        answer: "OSPF is a link-state interior gateway routing protocol.",
      },
      {
        question: "What algorithm does OSPF use to calculate paths?",
        answer: "It uses Dijkstra's Shortest Path First algorithm.",
      },
      {
        question: "What does the OSPF process ID identify?",
        answer:
          "It identifies a local OSPF process on that router; it does not have to match on neighbors.",
      },
      {
        question: "What is an OSPF area?",
        answer:
          "It is a logical division of an OSPF domain that limits link-state flooding and SPF scope.",
      },
      {
        question: "What is a wildcard mask?",
        answer:
          "It is the inverse of a subnet mask and selects interface addresses for an OSPF network statement.",
      },
      {
        question: "What does an OSPF neighbor adjacency allow?",
        answer: "It allows routers on a link to exchange and synchronize link-state information.",
      },
      {
        question: "What does an OSPF route marked O mean in the Cisco table?",
        answer: "It is an OSPF-learned intra-area route.",
      },
      {
        question: "What is the metric OSPF uses by default?",
        answer: "OSPF uses cost, commonly derived from interface bandwidth.",
      },
      { question: "Which command displays OSPF neighbors?", answer: "`show ip ospf neighbor`." },
      {
        question: "How is OSPF different from RIP?",
        answer:
          "OSPF is link-state and calculates paths from a topology database; RIP is distance-vector and uses hop count.",
      },
    ],
  }),
  makeLab({
    slug: "cn-ttl-packet-lifetime",
    title: "Observe TTL and Packet Lifetime",
    seoTitle: "Observe IPv4 TTL Across Routers",
    part: "Part 1",
    number: "10",
    summary: "Trace a packet in Simulation mode and observe TTL decrement at each router.",
    problem:
      "Send a Simple PDU across the multi-router topology in Packet Tracer Simulation mode. Open the PDU details at each hop and compare the IPv4 Time To Live field. Each forwarding router decrements TTL; switches do not decrement it.",
    language: "Cisco Packet Tracer Simulation",
    code: `# Send a packet, then inspect the IPv4 header at each hop
Source PC -> Router 1 -> Router 2 -> Router 3 -> Destination PC

TTL after each routed hop = previous TTL - 1`,
    input:
      "A source PC, a destination PC, and three routers along the path. Configure routes first so the packet can reach the destination.",
    output:
      "The source packet begins with an initial TTL. The captured IPv4 TTL is one lower after each router forwards it; the final host receives a packet whose TTL reflects the number of routed hops.",
    explanation: [
      "Configure the routers for end-to-end reachability and switch Packet Tracer to Simulation mode.",
      "Send a Simple PDU from the first PC to the last PC and step through the event list.",
      "Open each packet event and record the IPv4 TTL before and after every router.",
      "Confirm that routed hops decrement TTL by one and that Layer 2 switches do not.",
    ],
    complexity: {
      time: "O(h) header updates for h routed hops",
      space: "O(1) TTL field per packet",
    },
    mistakes: [
      "Counting switches as TTL-decrementing hops.",
      "Assuming TTL is a time measured in seconds; it is a hop limit in forwarding behavior.",
      "Forgetting to configure routes, so the packet never reaches later hops.",
    ],
    applications: [
      "Understand how traceroute discovers routed hops using TTL-limited probes.",
      "Prevent indefinitely circulating IPv4 packets from remaining in routing loops.",
    ],
    manualFigure: manualFigure(
      21,
      "Packet Tracer multi-router topology and Simulation mode screenshot showing the TTL field at the first hop.",
      "TTL capture across router hops",
    ),
    viva: [
      {
        question: "What does TTL stand for in IPv4?",
        answer: "Time To Live; routers use it as a hop limit to bound packet lifetime.",
      },
      {
        question: "When does an IPv4 router decrement TTL?",
        answer: "When it forwards the packet to another network.",
      },
      {
        question: "Does a Layer 2 switch normally decrement IP TTL?",
        answer: "No. A switch forwards the Ethernet frame without routing the IP packet.",
      },
      {
        question: "What happens when TTL reaches zero?",
        answer:
          "The router discards the packet and normally sends an ICMP Time Exceeded message to the source.",
      },
      {
        question: "Why is TTL useful in a routing loop?",
        answer:
          "It ensures a packet in a loop is eventually discarded instead of circulating indefinitely.",
      },
      {
        question: "What does traceroute use TTL for?",
        answer:
          "It sends probes with increasing TTL values to reveal successive routers along a path.",
      },
      {
        question: "Does TTL measure exact elapsed seconds in modern IP forwarding?",
        answer:
          "It is treated primarily as a hop limit; routers decrement it at each forwarding step.",
      },
      {
        question: "How many times should TTL drop across three routers?",
        answer:
          "It should drop by three from the source value, assuming the packet is forwarded through all three routers.",
      },
      {
        question: "Where can you inspect TTL in Packet Tracer?",
        answer:
          "Open the PDU details in Simulation mode and inspect the IPv4 header at each event.",
      },
      {
        question: "Is IPv6's equivalent field called TTL?",
        answer: "No. IPv6 uses the Hop Limit field, which serves a similar purpose.",
      },
    ],
  }),
  makeLab({
    slug: "cn-rip-routing",
    title: "Configure RIP Version 2",
    seoTitle: "Configure RIP Version 2 Routing",
    part: "Part 1",
    number: "11",
    summary: "Enable RIPv2 on three routers and verify learned routes and connectivity.",
    problem:
      "Configure Routing Information Protocol on the three routers from the manual. Use RIPv2 to advertise the connected networks, disable automatic classful summarization for the lab, then inspect learned routes and test PC-to-PC connectivity.",
    language: "Cisco IOS CLI",
    code: `enable
configure terminal
router rip
 version 2
 no auto-summary
 network <classful-major-network-for-connected-interface>
end
show ip protocols
show ip route rip`,
    input:
      "Three routers with addresses on the manual's LAN and transit networks. Add the appropriate `network` statement on each router for every participating major network.",
    output:
      "Routers learn remote networks through RIPv2. The routing table marks RIP-learned entries with R; ping between the end hosts succeeds after convergence and return routes are present.",
    pseudocode: `Enable RIP on each router
Select RIPv2 and disable automatic summarization
Advertise every directly connected participating network
Wait for routing updates
Inspect protocol status and learned routes
Ping between end hosts`,
    explanation: [
      "Assign addresses to router interfaces and hosts; verify the links are up.",
      "On every router, enable RIP, select version 2, and disable auto-summary for this classless lab topology.",
      "Advertise the connected networks using the appropriate RIP `network` statements.",
      "Inspect `show ip protocols` and `show ip route rip`, then test connectivity between end hosts.",
    ],
    complexity: {
      time: "Periodic route processing scales with neighbors and entries",
      space: "O(number of learned routes)",
    },
    mistakes: [
      "Configuring RIP on only one router.",
      "Using RIPv1 or leaving automatic summarization enabled in a discontiguous subnet lab.",
      "Expecting a route with a metric above 15 hops to be usable; 16 represents infinity in RIP.",
    ],
    applications: [
      "Teach distance-vector routing in a small, stable classroom topology.",
      "Recognize and maintain legacy networks that still use RIP.",
    ],
    manualFigure: manualFigure(
      15,
      "Manual RIPv2 lab topology showing three routers between two end LANs.",
      "RIP three-router topology",
    ),
    viva: [
      { question: "What does RIP stand for?", answer: "Routing Information Protocol." },
      {
        question: "What type of routing protocol is RIP?",
        answer: "It is a distance-vector interior gateway protocol.",
      },
      { question: "What metric does RIP use?", answer: "RIP uses hop count." },
      {
        question: "What is RIP's maximum usable hop count?",
        answer: "15 hops; a metric of 16 is treated as unreachable.",
      },
      {
        question: "How does RIPv2 differ from RIPv1?",
        answer:
          "RIPv2 carries subnet-mask information and supports classless routing, authentication, and multicast updates.",
      },
      {
        question: "What does `no auto-summary` do?",
        answer: "It disables automatic classful summarization of routes at network boundaries.",
      },
      {
        question: "How often does RIP typically send periodic updates?",
        answer: "RIP typically sends updates about every 30 seconds.",
      },
      {
        question: "What does a route marked R mean in Cisco `show ip route`?",
        answer: "It indicates a route learned through RIP.",
      },
      {
        question: "What problem can split horizon help reduce?",
        answer:
          "It helps reduce some routing loops by preventing a route from being advertised back through the interface where it was learned.",
      },
      {
        question: "How do you verify active RIP configuration?",
        answer: "Use `show ip protocols` and inspect RIP-learned entries with `show ip route rip`.",
      },
    ],
  }),
  makeLab({
    slug: "cn-wlan-wireless-lan",
    title: "Build a WLAN in Packet Tracer",
    seoTitle: "Configure a Wireless LAN in Packet Tracer",
    part: "Part 1",
    number: "12",
    summary: "Connect laptops wirelessly to an access point and verify local connectivity.",
    problem:
      "Create the WLAN shown in the manual with a wireless router, a wired PC, and laptops. Configure the SSID, wireless clients, addresses, and gateway, then ping between clients. The manual demonstrates WEP; use it only to reproduce the simulator exercise because WEP is obsolete and insecure.",
    language: "Cisco Packet Tracer GUI",
    code: `# Verify the wireless client configuration
IP address: <client-address-in-WLAN-subnet>
Subnet mask: <WLAN-subnet-mask>
Default gateway: <wireless-router-LAN-address>
SSID: Collegewifi  # example from the manual

# From a client command prompt
ping <wireless-router-LAN-address>
ping <peer-client-address>`,
    input:
      "A wireless router, a wired PC, and two laptops. The manual uses LAN gateway 192.168.0.1/24 and SSID `Collegewifi`; assign unique client addresses in that subnet.",
    output:
      "The laptops associate with the configured SSID and receive or use valid LAN settings. Pings to the wireless router and another client receive replies when the wireless link and IP configuration are correct.",
    explanation: [
      "Configure the wireless router's LAN address and SSID; disable its DHCP service if the lab requires static client addresses.",
      "Install or enable the laptop wireless adapter in Packet Tracer and power the device back on.",
      "Choose the SSID on each laptop and enter the simulator's configured security key.",
      "Assign unique IP addresses and the router gateway, then ping the gateway and peer client.",
    ],
    complexity: {
      time: "Association time depends on the wireless link",
      space: "O(number of associated clients) router state",
    },
    mistakes: [
      "Using different SSIDs or security settings on the access point and client.",
      "Forgetting to re-enable the laptop after changing its wireless module.",
      "Using WEP outside this isolated lab; modern networks should use WPA2-AES or WPA3 where available.",
    ],
    applications: [
      "Provide wireless access for laptops in a classroom or office.",
      "Plan guest Wi-Fi as a separate network from staff or internal devices.",
    ],
    manualFigure: manualFigure(
      30,
      "Packet Tracer WLAN topology showing a wireless router, wired PC, and two laptop clients.",
      "WLAN topology and client connectivity",
    ),
    viva: [
      {
        question: "What does SSID identify?",
        answer: "It is the name clients use to identify a wireless network.",
      },
      {
        question: "What is an access point's role?",
        answer: "It bridges wireless clients to a local network.",
      },
      {
        question: "Why do wireless clients need a matching security configuration?",
        answer:
          "The authentication and encryption settings must match before a client can join the WLAN.",
      },
      {
        question: "What is the function of the default gateway on a WLAN client?",
        answer: "It forwards the client's traffic to destinations outside its local subnet.",
      },
      {
        question: "Why is WEP unsuitable for a real deployment?",
        answer:
          "WEP is obsolete and can be broken quickly; use modern WPA2 or WPA3 security instead.",
      },
      {
        question: "What does DHCP do for a wireless client?",
        answer: "It can assign the client an IP address and other network settings automatically.",
      },
      {
        question: "What can prevent a laptop from seeing the SSID in Packet Tracer?",
        answer: "The wireless adapter may be absent, powered off, or not yet enabled.",
      },
      {
        question: "Does successful wireless association prove IP connectivity?",
        answer: "No. The client still needs correct IP settings, subnet, and gateway.",
      },
      {
        question: "What is an RF channel used for?",
        answer: "It selects a portion of the wireless frequency band for communication.",
      },
      {
        question: "How would you verify peer connectivity after joining the WLAN?",
        answer: "Check the client IP configuration and ping the gateway and another client.",
      },
    ],
  }),
  makeLab({
    slug: "cn-arp-address-resolution",
    title: "Observe ARP Address Resolution",
    seoTitle: "Observe ARP Resolution in a Packet Tracer LAN",
    part: "Part 1",
    number: "13",
    summary: "Inspect how a host resolves a local IPv4 next hop to a MAC address.",
    problem:
      "Create the simple LAN from the manual, inspect each host's ARP cache, send a Simple PDU or ping, and inspect the cache again. ARP resolves the next-hop IPv4 address to a link-layer MAC address on the local network.",
    language: "Packet Tracer Command Prompt",
    code: `# Inspect the IPv4-to-MAC cache
arp -a

# Generate local traffic to trigger resolution
ping <peer-ip-in-the-same-subnet>

# Inspect the cache again
arp -a`,
    input:
      "A LAN with two or more IPv4 hosts in the same subnet. Check the ARP cache before traffic, then ping a peer and inspect the cache again.",
    output:
      "The ARP cache is initially empty or lacks the peer entry. After traffic, it contains a mapping from the peer's IPv4 address to its MAC address; the ping succeeds if the peer is reachable.",
    explanation: [
      "Build the LAN and configure unique host IP addresses in one subnet.",
      "Run `arp -a` before sending traffic and note the current cache entries.",
      "Ping a peer or send a Simple PDU so the sender must resolve the next-hop MAC address.",
      "Run `arp -a` again and compare the learned IPv4-to-MAC mapping.",
    ],
    complexity: {
      time: "O(1) average cache lookup",
      space: "O(number of cached neighbor mappings)",
    },
    mistakes: [
      "Expecting ARP to resolve a remote host directly; a host ARPs for its local next hop.",
      "Checking the table before generating traffic and assuming the missing entry is a fault.",
      "Confusing an IP address with a MAC address.",
    ],
    applications: [
      "Diagnose a local IPv4 connectivity problem or stale neighbor entry.",
      "Understand why a host must learn the router's MAC address before sending off-subnet packets.",
    ],
    manualFigure: manualFigure(
      26,
      "Packet Tracer LAN topology and host ARP inspection screens from the manual.",
      "ARP topology and cache inspection",
    ),
    viva: [
      { question: "What does ARP stand for?", answer: "Address Resolution Protocol." },
      {
        question: "What does ARP resolve in an IPv4 LAN?",
        answer: "It maps a local next-hop IPv4 address to a link-layer MAC address.",
      },
      {
        question: "What is an ARP request?",
        answer: "It is a local broadcast asking which interface owns a specified IPv4 address.",
      },
      {
        question: "How does the owner respond to an ARP request?",
        answer: "It normally sends an ARP reply containing its MAC address.",
      },
      {
        question: "Does a host ARP for a remote Internet server's MAC address?",
        answer: "No. It ARPs for the local default gateway, which forwards the packet onward.",
      },
      {
        question: "What does `arp -a` display?",
        answer: "It displays the host's cached IP-to-MAC neighbor mappings.",
      },
      {
        question: "Why might an ARP cache be empty at first?",
        answer:
          "The host may not yet have communicated with a neighbor or its cache entry may have expired.",
      },
      {
        question: "What traffic can trigger an ARP lookup?",
        answer: "A packet sent to a local IPv4 destination or to the local default gateway.",
      },
      {
        question: "What is gratuitous ARP used for?",
        answer:
          "It announces or checks an address mapping, for example during address conflict detection or failover.",
      },
      {
        question: "Is ARP used by IPv6?",
        answer: "No. IPv6 uses Neighbor Discovery Protocol through ICMPv6.",
      },
    ],
  }),
  makeLab({
    slug: "cn-leaky-bucket",
    title: "Leaky Bucket Traffic Shaping",
    seoTitle: "Leaky Bucket Congestion Control in C",
    part: "Part 2",
    number: "14",
    summary: "Simulate a finite packet queue that transmits at a steady rate and drops overflow.",
    problem:
      "Implement the leaky bucket analogy from the manual. Incoming packet counts enter a fixed-capacity queue each second; the transmitter removes up to a fixed processing rate, and excess arrivals are dropped when the bucket is full.",
    language: "C",
    code: `#include <stdio.h>

#define MAX_SECONDS 25

static int min_int(int a, int b) {
    return a < b ? a : b;
}

int main(void) {
    int capacity, rate, seconds;
    int arrivals[MAX_SECONDS];
    int queued = 0;

    printf("Bucket capacity: ");
    if (scanf("%d", &capacity) != 1 || capacity <= 0) return 1;
    printf("Packets sent per second: ");
    if (scanf("%d", &rate) != 1 || rate <= 0) return 1;
    printf("Number of input seconds (1-%d): ", MAX_SECONDS);
    if (scanf("%d", &seconds) != 1 || seconds < 1 || seconds > MAX_SECONDS) return 1;

    for (int i = 0; i < seconds; ++i) {
        printf("Packets arriving at second %d: ", i + 1);
        if (scanf("%d", &arrivals[i]) != 1 || arrivals[i] < 0) return 1;
    }

    puts("\\nSecond  Arrived  Sent  Queued  Dropped");
    for (int i = 0; i < seconds || queued > 0; ++i) {
        int arrived = i < seconds ? arrivals[i] : 0;
        int dropped = 0;
        int accepted = arrived;

        if (queued + accepted > capacity) {
            dropped = queued + accepted - capacity;
            accepted -= dropped;
        }
        queued += accepted;

        int sent = min_int(queued, rate);
        queued -= sent;
        printf("%6d  %7d  %4d  %6d  %7d\\n", i + 1, arrived, sent, queued, dropped);
    }
    return 0;
}`,
    input: "Sample: bucket capacity 10, output rate 4 packets/second, three arrivals: 6, 8, 1.",
    output:
      "The table shows packets arriving, sent, left in the queue, and dropped each second. For the sample, the queue drains after the input ends; no packets are dropped because the queue never exceeds capacity.",
    pseudocode: `Read bucket capacity, output rate, and arrivals per second
For each input second:
  Add arrivals to the queue
  If queue exceeds capacity, count and discard the overflow
  Send min(queue, output rate)
  Report arrived, sent, queued, and dropped packets
After the last arrival, continue leaking until the queue is empty`,
    explanation: [
      "Read a positive bucket capacity and processing rate, followed by one arrival count per input second.",
      "Add each arrival to the queued packets and discard any amount above the bucket capacity.",
      "Transmit up to the configured rate and report the remaining queue and dropped count.",
      "After input stops, continue transmitting at the same rate until the queue is empty.",
    ],
    complexity: {
      time: "O(n + q/r) for n input seconds and queued packets q",
      space: "O(n) for the arrival schedule",
    },
    mistakes: [
      "Sending more packets than the queue contains.",
      "Dropping packets before accounting for the current queue contents.",
      "Stopping after the last arrival and failing to drain the remaining queue.",
    ],
    applications: [
      "Smooth bursty traffic before it enters a constrained network link.",
      "Model a fixed-rate traffic shaper or a finite output buffer in a router.",
    ],
    manualFigure: manualFigure(
      36,
      "The manual's Leaky Bucket overview and C implementation page.",
      "Leaky Bucket program and algorithm summary",
    ),
    viva: [
      {
        question: "What is the bucket capacity?",
        answer: "It is the maximum number of packets the queue can hold.",
      },
      {
        question: "What does the leak or processing rate represent?",
        answer: "It is the maximum number of packets transmitted during each time interval.",
      },
      {
        question: "What happens when arrivals exceed free capacity?",
        answer: "The excess packets are dropped in this finite-buffer model.",
      },
      {
        question: "Why is the output rate smoother than the input?",
        answer: "The sender releases packets at a controlled rate regardless of bursty arrivals.",
      },
      {
        question: "What does the program do after arrivals stop?",
        answer: "It continues transmitting queued packets until the bucket is empty.",
      },
      {
        question: "How does increasing bucket capacity affect drops?",
        answer:
          "It can absorb larger bursts, but it does not increase the configured steady output rate.",
      },
      {
        question: "How does this model differ from token bucket shaping?",
        answer:
          "Leaky bucket produces a more constant output rate, while token bucket permits bursts when tokens have accumulated.",
      },
      {
        question: "What is the role of `min(queue, rate)`?",
        answer:
          "It prevents the program from transmitting more packets than are queued or allowed per interval.",
      },
      {
        question: "Name a practical use of leaky bucket. ",
        answer: "It can enforce a traffic rate or smooth bursts before a constrained link.",
      },
      {
        question: "What are the time and space costs for n input intervals?",
        answer:
          "The simulation takes O(n plus drain intervals); the arrival array uses O(n) space.",
      },
    ],
  }),
];

export const cnPrograms: LabProgram[] = [...cnPacketTracerPrograms, ...cnCodePrograms];
