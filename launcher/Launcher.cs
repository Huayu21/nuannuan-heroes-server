using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;

static class Program
{
    [STAThread]
    static void Main(string[] args)
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new LauncherForm());
    }
}

class Account
{
    public string Sn;
    public string Name;
    public string Password;
    public Button Button;
    public Process Game;
    public Account(string sn, string name, string password) { Sn = sn; Name = name; Password = password; }
}

class ManifestFile
{
    public string Path;
    public long Size;
    public string Sha256;
    public bool IsGzip;
    public ManifestFile(string path, long size, string sha256, bool isGzip) { Path = path; Size = size; Sha256 = sha256; IsGzip = isGzip; }
}

class LeakRule
{
    public string Name, File;
    public LeakRule(string name, string file) { Name = name; File = file; }
}

class PortOwner
{
    public string Protocol;
    public string Address;
    public int Port;
    public int Pid;
    public PortOwner(string protocol, string address, int port, int pid) { Protocol = protocol; Address = address; Port = port; Pid = pid; }
}

class LogPortTip
{
    public int Start, End;
    public string Detail;
    public LogPortTip(int start, int end, string detail) { Start = start; End = end; Detail = detail; }
}

class LauncherForm : Form
{
    static readonly string[] Languages = { "en", "cn", "tw", "kr" };
    const string DefaultGameDir = @"C:\vindictus_tw261215";
    const string GmPageUrl = "http://127.0.0.1/gm/index.html";
    const string NodeDownload = "https://nodejs.org/dist/v24.22.1/node-v24.22.1-x64.msi";
    static readonly Version MinNode = new Version(24, 22, 1);
    const string ClientCertName = "villains LAN server certificate (client trust)";
    const string RuleGroup = "vds-launcher-server";
    static readonly string[] RuleDisplayNames = { "vds-launcher-server-tcp", "vds-launcher-server-udp", "vds-launcher-server-pvp" };
    static readonly int[] ServerTcpPorts = { 80, 443, 8913, 47611, 27015, 27003, 27005, 28018 };
    static readonly int[] ServerUdpPorts = { 29036, 26000, 26001, 26002 };
    const int DbPort = 54320;
    const string DatabaseUrl = "postgres://postgres@127.0.0.1:54320/postgres";
    static readonly string SettingsFile = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "villains-launcher.json");

    readonly string root = AppDomain.CurrentDomain.BaseDirectory.TrimEnd('\\');
    readonly string serverDir;
    readonly string dbDir;
    const string DbDirArgument = @"..\..\Data\server\db";
    readonly Account[] accounts = { new Account("000000001", "Lumielle", SecondPasswordOf("000000001")), new Account("000000002", "Calia", SecondPasswordOf("000000002")) };

    ComboBox cboLang;
    TextBox txtServerGame;
    TextBox txtServerIp;
    Button btnServer, btnResetDatabase, btnGm, btnServerBrowse;
    Label lblServer, lblServerVersion;
    RichTextBox serverLog;
    bool serverStarting, serverStopping, resettingDatabase;

    TextBox txtGame, txtIp, txtSn;
    Button btnBrowse, btnConnect, btnShutdown;
    Label lblClient;
    RichTextBox clientLog;
    bool updating;
    bool playing;
    bool updated;
    string updatedIp;
    Process launchedGame;

    System.Windows.Forms.Timer timer;
    Process server;
    Process startedDatabase;
    IntPtr serverJob = IntPtr.Zero;
    bool closing;
    string serverIp;
    string resolvedFor;
    string resolvedGame;
    bool leakRulesOn;
    string leakGameDir;
    bool leakHelpersHeldShown;

    ToolTip portsInUseTip;
    bool portsInUseShown;
    bool portsInUseLookupRunning;
    string portsInUseDetail;
    Control portsInUseTipControl;
    string portsInUseTipText;
    readonly List<LogPortTip> serverLogPortTips = new List<LogPortTip>();
    LogPortTip serverLogPortTipShown;

    public LauncherForm()
    {
        serverDir = Path.GetFullPath(Path.Combine(root, "server"));
        dbDir = Path.GetFullPath(Path.Combine(serverDir, DbDirArgument));

        Text = "villains launcher";
        Font = new Font("Segoe UI", 9f);
        FormBorderStyle = FormBorderStyle.FixedSingle;
        MaximizeBox = false;
        StartPosition = FormStartPosition.CenterScreen;
        ClientSize = new Size(600, 736);

        var grpServer = new GroupBox { Text = "Server (this PC)", Location = new Point(12, 8), Size = new Size(576, 300), BackColor = Color.FromArgb(214, 218, 224) };
        grpServer.Controls.Add(new Label { Text = "Game folder:", Location = new Point(15, 29), AutoSize = true });
        txtServerGame = new TextBox { Text = DefaultGameDir, Location = new Point(100, 26), Width = 390 };
        txtServerGame.TextChanged += delegate { if (CleanPath(txtGame.Text) == DefaultGameDir) txtGame.Text = txtServerGame.Text; };
        grpServer.Controls.Add(txtServerGame);
        btnServerBrowse = new Button { Text = "...", Location = new Point(494, 25), Size = new Size(34, txtServerGame.Height + 2) };
        btnServerBrowse.Click += delegate { BrowseFolder(txtServerGame); };
        grpServer.Controls.Add(btnServerBrowse);
        cboLang = new ComboBox { Location = new Point(15, 60), Width = 60, DropDownStyle = ComboBoxStyle.DropDownList };
        cboLang.Items.AddRange(Languages);
        cboLang.SelectedIndex = 0;
        grpServer.Controls.Add(cboLang);
        btnServer = new Button { Text = "Start Server", Location = new Point(85, 56), Size = new Size(190, 30), Font = new Font("Segoe UI", 11f, FontStyle.Bold) };
        btnServer.Click += OnServerClick;
        grpServer.Controls.Add(btnServer);
        btnResetDatabase = new Button { Text = "Reset Database", Location = new Point(285, 56), Size = new Size(130, 30), BackColor = Color.FromArgb(200, 60, 60), ForeColor = Color.White, FlatStyle = FlatStyle.Flat };
        btnResetDatabase.Click += OnResetDatabaseClick;
        grpServer.Controls.Add(btnResetDatabase);
        btnGm = new Button { Text = "GM Tool", Location = new Point(425, 56), Size = new Size(136, 30) };
        btnGm.Click += OnGmClick;
        grpServer.Controls.Add(btnGm);
        portsInUseTip = new ToolTip();
        grpServer.MouseMove += OnServerGroupMouseMove;
        grpServer.MouseLeave += delegate { HidePortsInUseTip(); };
        grpServer.Controls.Add(new Label { Text = "LAN IP:", Location = new Point(15, 95), AutoSize = true });
        txtServerIp = new TextBox { Location = new Point(70, 92), Width = 150, ReadOnly = true, BackColor = Color.White };
        grpServer.Controls.Add(txtServerIp);
        lblServer = new Label { Location = new Point(230, 91), Size = new Size(331, 30) };
        grpServer.Controls.Add(lblServer);
        lblServerVersion = new Label { Location = new Point(15, 122), Size = new Size(546, 18), Font = new Font("Segoe UI", 9f, FontStyle.Bold), ForeColor = Color.RoyalBlue };
        grpServer.Controls.Add(lblServerVersion);
        serverLog = new RichTextBox { Location = new Point(15, 144), Size = new Size(546, 146), ReadOnly = true, BackColor = Color.White, DetectUrls = false };
        serverLog.MouseMove += OnServerLogMouseMove;
        serverLog.MouseLeave += delegate { HideServerLogPortTip(); };
        grpServer.Controls.Add(serverLog);
        Controls.Add(grpServer);

        var grpClient = new GroupBox { Text = "Play (this PC connects to a server)", Location = new Point(12, 316), Size = new Size(576, 390) };
        grpClient.Controls.Add(new Label { Text = "Game folder:", Location = new Point(15, 29), AutoSize = true });
        txtGame = new TextBox { Text = DefaultGameDir, Location = new Point(100, 26), Width = 390 };
        txtGame.TextChanged += delegate { resolvedFor = null; updated = false; RefreshButtons(); };
        grpClient.Controls.Add(txtGame);
        btnBrowse = new Button { Text = "...", Location = new Point(494, 25), Size = new Size(34, txtGame.Height + 2) };
        btnBrowse.Click += OnBrowseClick;
        grpClient.Controls.Add(btnBrowse);
        grpClient.Controls.Add(new Label { Text = "Server IP:", Location = new Point(15, 64), AutoSize = true });
        txtIp = new TextBox { Location = new Point(100, 61), Width = 175 };
        txtIp.TextChanged += delegate { updated = false; RefreshButtons(); };
        grpClient.Controls.Add(txtIp);
        for (int i = 0; i < accounts.Length; i++)
        {
            var a = accounts[i];
            a.Button = new Button
            {
                Text = "[" + a.Sn + "] " + a.Name + "\r\nSecond password: " + a.Password,
                Location = new Point(15, 98 + i * 62),
                Size = new Size(250, 56),
                Font = new Font("Segoe UI", 11f),
                Tag = a
            };
            a.Button.Click += OnPlayClick;
            grpClient.Controls.Add(a.Button);
        }
        txtSn = new TextBox { Location = new Point(15, 228), Width = 160, Font = new Font("Segoe UI", 10f) };
        grpClient.Controls.Add(txtSn);
        btnConnect = new Button { Text = "Connect", Location = new Point(180, 226), Size = new Size(85, 29) };
        btnConnect.Click += OnConnectClick;
        grpClient.Controls.Add(btnConnect);
        btnShutdown = new Button { Text = "Shutdown", Location = new Point(270, 226), Size = new Size(85, 29), BackColor = Color.FromArgb(200, 60, 60), ForeColor = Color.White, FlatStyle = FlatStyle.Flat };
        btnShutdown.Click += OnShutdownClick;
        grpClient.Controls.Add(btnShutdown);
        txtSn.HandleCreated += delegate { SendMessage(txtSn.Handle, 0x1501, (IntPtr)1, "sn, e.g. 000000003"); };
        lblClient = new Label { Location = new Point(275, 100), Size = new Size(286, 40), ForeColor = Color.Gray };
        grpClient.Controls.Add(lblClient);
        clientLog = new RichTextBox { Location = new Point(15, 264), Size = new Size(546, 114), ReadOnly = true, BackColor = Color.White, DetectUrls = false };
        grpClient.Controls.Add(clientLog);
        Controls.Add(grpClient);

        timer = new System.Windows.Forms.Timer { Interval = 5000 };
        timer.Tick += delegate { RefreshButtons(); };

        Load += OnLoad;
        FormClosing += OnFormClosing;
    }

    void OnLoad(object sender, EventArgs e)
    {
        serverIp = DetectLanIp();
        txtServerIp.Text = serverIp ?? "";
        txtIp.Text = serverIp ?? "";
        LoadSettings();
        lblServer.Text = serverIp == null ? "No network found." : "Players type this IP.";
        if (!File.Exists(Path.Combine(serverDir, @"src\index.js")))
            ServerLog("Put the launcher back in its folder (server and assets live beside the exe).", Color.Red);
        else
            ServerLog("Server PC: pick a language, click Start Server.", Color.Black);
        ClientLog("Player PC: pick the game folder, type the server IP, click a character (it checks the server, updates and starts).", Color.Black);
        if (!PortsBusy()) Task.Run(() => CloseFirewall());
        if (Process.GetProcessesByName(GameProcName()).Length > 0) leakRulesOn = true;
        else ClearLeakBlock(false);
        RefreshButtons();
        timer.Start();
    }

    readonly Dictionary<int, DateTime> windowlessSince = new Dictionary<int, DateTime>();
    readonly HashSet<int> hadWindow = new HashSet<int>();

    void EndStuckGames()
    {
        var alive = new HashSet<int>();
        foreach (var p in Process.GetProcessesByName(GameProcName()))
        {
            try
            {
                alive.Add(p.Id);
                if (p.MainWindowHandle != IntPtr.Zero) { hadWindow.Add(p.Id); windowlessSince.Remove(p.Id); continue; }
                if (!hadWindow.Contains(p.Id) && DateTime.Now - p.StartTime < TimeSpan.FromSeconds(60)) continue;
                DateTime since;
                if (!windowlessSince.TryGetValue(p.Id, out since)) { windowlessSince[p.Id] = DateTime.Now; continue; }
                if (DateTime.Now - since < TimeSpan.FromSeconds(10)) continue;
                p.Kill();
                windowlessSince.Remove(p.Id);
                ClientLog("A closed game did not exit by itself, so it was ended.", Color.Black);
            }
            catch { }
        }
        foreach (var id in windowlessSince.Keys.Where(k => !alive.Contains(k)).ToList()) windowlessSince.Remove(id);
        hadWindow.RemoveWhere(id => !alive.Contains(id));
    }

    void RefreshButtons()
    {
        EndStuckGames();
        bool serverAlive = server != null && !server.HasExited;
        bool portsBusy = PortsBusy();
        bool gameRunning = Process.GetProcessesByName(GameProcName()).Length > 0;
        if (leakRulesOn && !gameRunning && !playing) ClearLeakBlock(true);
        bool serverBusy = resettingDatabase || serverStarting || serverStopping;
        portsInUseShown = false;
        if (resettingDatabase) SetServerButton(false, "Resetting data...");
        else if (serverStarting) SetServerButton(false, "Starting...");
        else if (serverStopping) SetServerButton(false, "Stopping...");
        else if (serverAlive) SetServerButton(true, "Stop Server");
        else if (portsBusy) { SetServerButton(false, "Ports in use\r\n(another server is running?)"); portsInUseShown = true; }
        else SetServerButton(true, "Start Server");
        btnResetDatabase.Enabled = !serverBusy && !serverAlive && !portsBusy;
        cboLang.Enabled = !serverBusy && !serverAlive && !portsBusy;
        if (portsInUseShown) RefreshPortsInUseDetail();
        else { portsInUseDetail = null; HidePortsInUseTip(); }

        bool clientBusy = updating || playing;
        bool gameFound = GameFolder() != null;
        bool ready = updated && updatedIp == txtIp.Text.Trim();
        foreach (var a in accounts) a.Button.Enabled = !clientBusy && !gameRunning && gameFound;
        btnConnect.Enabled = !clientBusy && !gameRunning && gameFound;
        btnShutdown.Enabled = IsLaunchedGameRunning();
        lblClient.Text = ready ? "Up to date. Click a character." : "Click a character — it checks the server, updates and starts.";
    }

    void SetServerButton(bool enabled, string text)
    {
        btnServer.Enabled = enabled;
        if (btnServer.Text != text) btnServer.Text = text;
    }

    static string GameExe()
    {
        return "heroes_x64.exe";
    }

    static string GameProcName()
    {
        return Path.GetFileNameWithoutExtension(GameExe());
    }

    string GameFolder()
    {
        string text = CleanPath(txtGame.Text);
        if (text != resolvedFor || resolvedGame == null)
        {
            resolvedFor = text;
            string exe = FindFile(text, GameExe(), 4);
            resolvedGame = exe == null ? null : Path.GetDirectoryName(exe);
        }
        return resolvedGame;
    }

    void LogTo(RichTextBox box, string text, Color color)
    {
        if (InvokeRequired) { BeginInvoke(new Action(delegate { LogTo(box, text, color); })); return; }
        box.SelectionStart = box.TextLength;
        box.SelectionColor = color;
        box.AppendText(DateTime.Now.ToString("HH:mm:ss") + "  " + text + "\r\n");
        box.ScrollToCaret();
    }

    void LogBoldTo(RichTextBox box, string text, Color color)
    {
        if (InvokeRequired) { BeginInvoke(new Action(delegate { LogBoldTo(box, text, color); })); return; }
        box.SelectionStart = box.TextLength;
        box.SelectionFont = new Font(box.Font, FontStyle.Bold);
        LogTo(box, text, color);
        box.SelectionFont = box.Font;
    }

    void ServerLog(string t, Color c) { LogTo(serverLog, t, c); }
    void ServerOk(string t) { LogTo(serverLog, t, Color.Green); }

    void ServerOkWithPortTip(string text, string portTip)
    {
        if (InvokeRequired) { BeginInvoke(new Action(delegate { ServerOkWithPortTip(text, portTip); })); return; }
        int start = serverLog.TextLength;
        LogTo(serverLog, text, Color.Green);
        serverLogPortTips.Add(new LogPortTip(start, serverLog.TextLength, portTip));
    }
    void ServerWarn(string t) { LogTo(serverLog, t, Color.DarkOrange); }
    void ServerFail(string t) { LogTo(serverLog, t, Color.Red); }
    void ClientLog(string t, Color c) { LogTo(clientLog, t, c); }
    void ClientOk(string t) { LogTo(clientLog, t, Color.Green); }
    void ClientWarn(string t) { LogTo(clientLog, t, Color.DarkOrange); }
    void ClientFail(string t) { LogTo(clientLog, t, Color.Red); }

    async void OnServerClick(object sender, EventArgs e)
    {
        if (server != null && !server.HasExited)
        {
            serverStopping = true;
            RefreshButtons();
            await Task.Run(() => StopServer());
            serverStopping = false;
            RefreshButtons();
            return;
        }
        serverStarting = true;
        RefreshButtons();
        string gameDir = CleanPath(txtServerGame.Text);
        string lang = (string)cboLang.SelectedItem;
        SaveSettings(gameDir, CleanPath(txtGame.Text), txtIp.Text.Trim(), lang);
        try
        {
            await Task.Run(() => StartServer(gameDir, lang));
        }
        catch (Exception ex)
        {
            ServerFail("Server: " + ex.Message);
        }
        serverStarting = false;
        RefreshButtons();
    }

    void StartServer(string gameDir, string lang)
    {
        if (!File.Exists(Path.Combine(serverDir, @"src\index.js"))) throw new Exception("server folder not found beside the launcher exe.");
        string node = FindNode();
        if (node == null) { NodeMissing(); return; }
        string ip = DetectLanIp();
        if (ip == null) throw new Exception("no network. Connect the cable or Wi-Fi and try again.");
        serverIp = ip;
        BeginInvoke(new Action(delegate { txtServerIp.Text = ip; }));

        string srcds = FindFile(gameDir, "srcds_x64.exe", 4);
        if (srcds != null) ServerOk("PvP on (" + Path.GetDirectoryName(srcds) + ")");
        else ServerLog("PvP off (no game in " + gameDir + ")", Color.Black);

        ServerLog("Checking the certificate and the firewall...", Color.Black);
        string output;
        string script = ServerSetupScript
            .Replace("__IP__", PsQuote(ip)).Replace("__DIR__", PsQuote(serverDir))
            .Replace("__NODE__", PsQuote(node)).Replace("__SRCDS__", PsQuote(srcds ?? ""));
        int code = RunPowerShell(script, 120000, out output);
        foreach (var line in output.Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries))
        {
            if (line == "CERT OK") ServerOk("Certificate OK");
            else if (line == "CERT NEW") { ServerOk("New certificate made"); ServerWarn("New certificate: on every OTHER player PC, close the game and click Check again."); }
            else if (line == "FIREWALL OK") ServerOk("Firewall open (home network only)");
            else if (line.StartsWith("UNBLOCKED ")) ServerWarn("Removed a firewall rule that blocked the server: " + line.Substring(10));
            else if (line.StartsWith("ERROR: ")) ServerFail(line.Substring(7));
        }
        if (code != 0) throw new Exception("setup failed (see the red line above).");

        InstallServerPackages(node);
        StartPglite(node);
        InitDb(node, lang);

        var args = "src\\index.js " + lang + " " + ip + " " + DatabaseUrl + " \"" + (srcds != null ? Path.GetDirectoryName(srcds) : "").Replace("\\", "\\\\") + "\"";
        var psi = new ProcessStartInfo(node, args) { WorkingDirectory = serverDir, UseShellExecute = false, CreateNoWindow = true };
        ServerLog("Starting the server... (the first time takes about a minute)", Color.Black);
        var proc = Process.Start(psi);
        if (serverJob != IntPtr.Zero) AssignProcessToJobObject(serverJob, proc.Handle);
        else serverJob = KillOnCloseJob(proc);
        proc.EnableRaisingEvents = true;
        proc.Exited += delegate
        {
            if (closing || serverStopping) return;
            if (proc.ExitCode == 0) ServerWarn("The server has stopped.");
            else { ServerFail("The server stopped with an error (code " + proc.ExitCode + "). Last lines of the log:"); foreach (var l in LastLogLines(8)) ServerFail("  " + l); }
        };
        server = proc;

        for (int i = 0; i < 180 && !proc.HasExited; i++)
        {
            if (HttpGet("http://" + ip + "/cert.pem", 2000) != null)
            {
                ServerOk("SERVER IS RUNNING.  Server IP: " + ip + "   Keep this window open.");
                string version = ServerVersion(ip);
                LogBoldTo(serverLog, "Server version: " + (version ?? "unknown"), Color.RoyalBlue);
                BeginInvoke(new Action(delegate
                {
                    lblServer.Text = "Server IP: " + ip + "\r\nPlayers type this IP. Keep this window open.";
                    lblServerVersion.Text = "Server version: " + (version ?? "unknown");
                }));
                return;
            }
            Thread.Sleep(1000);
        }
        if (!proc.HasExited) ServerWarn("The server does not answer yet. Look at the newest file in " + Path.Combine(serverDir, ".log"));
    }

    void StartPglite(string node)
    {
        if (PortOpen("127.0.0.1", DbPort))
        {
            ServerOkWithPortTip("Database already running (127.0.0.1:" + DbPort + ")", DescribePortsInUse("Database port in use:", new[] { DbPort }, new int[0]));
            return;
        }
        ServerLog("Starting the database (pglite)...", Color.Black);
        Directory.CreateDirectory(dbDir);
        var psi = new ProcessStartInfo(node, "pglite.js " + DbPort + " " + DbDirArgument) { WorkingDirectory = serverDir, UseShellExecute = false, CreateNoWindow = true };
        var proc = Process.Start(psi);
        if (serverJob != IntPtr.Zero) AssignProcessToJobObject(serverJob, proc.Handle);
        else serverJob = KillOnCloseJob(proc);
        startedDatabase = proc;
        for (int i = 0; i < 60; i++)
        {
            if (PortOpen("127.0.0.1", DbPort)) { ServerOk("Database running (127.0.0.1:" + DbPort + ")"); return; }
            if (proc.HasExited) throw new Exception("the database did not start (exit code " + proc.ExitCode + ").");
            Thread.Sleep(500);
        }
        throw new Exception("the database did not answer on 127.0.0.1:" + DbPort + ".");
    }

    static bool PortOpen(string host, int port)
    {
        try
        {
            using (var c = new TcpClient())
            {
                var r = c.BeginConnect(host, port, null, null);
                if (!r.AsyncWaitHandle.WaitOne(500)) return false;
                c.EndConnect(r);
                return true;
            }
        }
        catch { return false; }
    }

    void InstallServerPackages(string node)
    {
        var lockFile = new FileInfo(Path.Combine(serverDir, "package-lock.json"));
        var installed = new FileInfo(Path.Combine(serverDir, @"node_modules\.package-lock.json"));
        if (installed.Exists && installed.LastWriteTimeUtc >= lockFile.LastWriteTimeUtc) return;
        string npm = Path.Combine(Path.GetDirectoryName(node), "npm.cmd");
        if (!File.Exists(npm)) throw new Exception("npm is missing next to " + node + ". Install Node.js again: " + NodeDownload);
        ServerLog("Installing the server packages (npm ci)...", Color.Black);
        string output;
        string cmd = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), "cmd.exe");
        int code = RunHidden(cmd, "/d /s /c \"\"" + npm + "\" ci --omit=dev\"", serverDir, 600000, out output);
        if (code != 0)
        {
            foreach (var line in output.Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries).Reverse().Take(8).Reverse()) ServerFail("  " + line);
            throw new Exception("npm ci failed (the first start needs internet).");
        }
        ServerOk("Server packages installed");
    }

    void OnGmClick(object sender, EventArgs e)
    {
        try
        {
            Process.Start(new ProcessStartInfo(GmPageUrl) { UseShellExecute = true });
        }
        catch (Exception ex)
        {
            ServerFail("GM Tool: " + ex.Message);
        }
    }

    async void OnResetDatabaseClick(object sender, EventArgs e)
    {
        if (MessageBox.Show(this, "Reset Database puts every account and character back to the start.\r\nAll changes made in the game are lost. Reset now?", "villains launcher", MessageBoxButtons.YesNo, MessageBoxIcon.Warning) != DialogResult.Yes) return;
        resettingDatabase = true;
        RefreshButtons();
        string lang = (string)cboLang.SelectedItem;
        try
        {
            await Task.Run(delegate
            {
                string node = FindNode();
                if (node == null) { NodeMissing(); return; }
                InstallServerPackages(node);
                StopPglite();
                DeleteDatabase();
                StartPglite(node);
                InitDb(node, lang);
                StopPglite();
            });
        }
        catch (Exception ex)
        {
            ServerFail("Reset Database: " + ex.Message);
        }
        resettingDatabase = false;
        RefreshButtons();
    }

    void InitDb(string node, string lang)
    {
        ServerLog("Initializing the database...", Color.Black);
        string output;
        int code = RunHidden(node, "initDb.js " + lang + " " + DatabaseUrl, serverDir, 600000, out output);
        if (code != 0)
        {
            foreach (var line in output.Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries).Reverse().Take(8).Reverse()) ServerFail("  " + line);
            throw new Exception("the database init failed.");
        }
        ServerOk("Database ready");
    }

    void StopPglite()
    {
        KillDbOnPort();
        if (serverJob != IntPtr.Zero) { CloseHandle(serverJob); serverJob = IntPtr.Zero; }
    }

    void StopStartedDatabase()
    {
        try
        {
            if (startedDatabase != null && !startedDatabase.HasExited)
            {
                startedDatabase.Kill();
                startedDatabase.WaitForExit(15000);
            }
        }
        catch { }
        startedDatabase = null;
    }

    void KillDbOnPort()
    {
        int pid = DbListenerPid();
        if (pid == 0) return;
        try
        {
            Process db = Process.GetProcessById(pid);
            db.Kill();
            db.WaitForExit(15000);
        }
        catch { }
    }

    static int DbListenerPid()
    {
        string output;
        RunHidden("netstat.exe", "-ano -p tcp", null, 15000, out output);
        foreach (var line in output.Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries))
        {
            Match m = Regex.Match(line, @"^\s*TCP\s+127\.0\.0\.1:" + DbPort + @"\s+\S+\s+LISTENING\s+(\d+)\s*$");
            if (m.Success) return int.Parse(m.Groups[1].Value);
        }
        return 0;
    }

    void DeleteDatabase()
    {
        string dir = dbDir;
        for (int i = 0; i < 20 && Directory.Exists(dir); i++)
        {
            try { Directory.Delete(dir, true); }
            catch { Thread.Sleep(300); }
        }
        if (Directory.Exists(dir)) throw new Exception("could not delete " + dir + " (is the database still running?).");
    }

    void StopServer()
    {
        try { if (server != null && !server.HasExited) server.Kill(); } catch { }
        if (server != null) server.WaitForExit(15000);
        StopPglite();
        CloseFirewall();
        ServerOk("Server stopped. Firewall closed.");
        BeginInvoke(new Action(delegate { lblServer.Text = serverIp == null ? "No network found." : "Players type this IP."; lblServerVersion.Text = ""; }));
    }

    static void CloseFirewall()
    {
        string output;
        foreach (var name in RuleDisplayNames)
            RunHidden("netsh.exe", "advfirewall firewall delete rule name=\"" + name + "\"", null, 15000, out output);
    }

    static readonly LeakRule[] LeakRules =
    {
        new LeakRule("vds-launcher-client-ngclient", "NGClient.aes"),
        new LeakRule("vds-launcher-client-ngclient-sixtyfour", "NGClient64.aes"),
        new LeakRule("vds-launcher-client-blackcall", @"BlackCipher\BlackCall.aes"),
        new LeakRule("vds-launcher-client-blackcall-sixtyfour", @"BlackCipher\BlackCall64.aes"),
        new LeakRule("vds-launcher-client-blackcipher", @"BlackCipher\BlackCipher.aes"),
        new LeakRule("vds-launcher-client-blackcipher-sixtyfour", @"BlackCipher\BlackCipher64.aes"),
        new LeakRule("vds-launcher-client-blackxchg", @"BlackCipher\BlackXchg.aes"),
        new LeakRule("vds-launcher-client-ngservice", @"BlackCipher\NGService.exe"),
    };

    void BlockLeak(string gameDir)
    {
        leakRulesOn = true;
        leakGameDir = gameDir;
        leakHelpersHeldShown = false;
        int found = 0, made = 0;
        string output;
        foreach (var r in LeakRules)
        {
            RunHidden("netsh.exe", "advfirewall firewall delete rule name=\"" + r.Name + "\"", null, 15000, out output);
            string path = Path.Combine(gameDir, r.File);
            if (!File.Exists(path)) continue;
            found++;
            if (RunHidden("netsh.exe", "advfirewall firewall add rule name=\"" + r.Name + "\" dir=out action=block program=\"" + path + "\"", null, 15000, out output) != 0)
                ClientFail("Leak block: netsh refused the rule for " + r.File + " (" + output.Trim() + ")");
            else made++;
        }
        if (made == 0 && found > 0) throw new Exception("could not add the leak-block firewall rules (see the red lines above).");
        if (made == 0) { leakRulesOn = false; ClientWarn("No NGS helper programs found in the game folder, nothing to block."); }
        else ClientOk("NGS helpers blocked from the internet while the game runs (" + made + " of " + found + " found)");
    }

    // the leak-block rules come off only once no NGS helper of the game is left running: each is killed and waited for first
    void ClearLeakBlock(bool announce)
    {
        var helpersLeft = EndLeakHelpers();
        if (helpersLeft.Count > 0)
        {
            if (!leakHelpersHeldShown) ClientWarn("NGS leak block kept: these helpers would not end yet: " + string.Join(", ", helpersLeft));
            leakHelpersHeldShown = true;
            leakRulesOn = true;
            return;
        }
        int removed = 0;
        string output;
        foreach (var r in LeakRules)
            if (RunHidden("netsh.exe", "advfirewall firewall delete rule name=\"" + r.Name + "\"", null, 15000, out output) == 0) removed++;
        leakRulesOn = false;
        leakHelpersHeldShown = false;
        if (announce && removed > 0) ClientOk("NGS leak block removed, the network is open again (" + removed + " rules)");
    }

    // the game folder the leak-block rules were made for: the one the game was started from, else the Game folder setting
    string LeakGameDir()
    {
        if (leakGameDir != null) return leakGameDir;
        string exe = FindFile(CleanPath(txtGame.Text), GameExe(), 4);
        leakGameDir = exe == null ? null : Path.GetDirectoryName(exe);
        return leakGameDir;
    }

    // kills every running NGS helper program of the game folder and waits for it; returns the ones still running
    List<string> EndLeakHelpers()
    {
        string gameDir = LeakGameDir();
        var left = new List<string>();
        foreach (var r in LeakRules)
        {
            string fileName = Path.GetFileName(r.File);
            string procName = fileName.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) ? fileName.Substring(0, fileName.Length - 4) : fileName;
            string rulePath = gameDir == null ? null : Path.GetFullPath(Path.Combine(gameDir, r.File));
            foreach (var p in Process.GetProcessesByName(procName))
            {
                string image = ImagePathOf(p);
                if (rulePath != null && image != null && !string.Equals(Path.GetFullPath(image), rulePath, StringComparison.OrdinalIgnoreCase)) continue;
                try { if (!p.HasExited) { p.Kill(); p.WaitForExit(3000); } } catch { }
                try { if (!p.HasExited) left.Add(fileName + " (pid " + p.Id + ")"); } catch { }
            }
        }
        return left;
    }

    static string ImagePathOf(Process p)
    {
        IntPtr handle = OpenProcess(ProcessQueryLimitedInformation, false, p.Id);
        if (handle == IntPtr.Zero) return null;
        try
        {
            var path = new StringBuilder(1024);
            int size = path.Capacity;
            return QueryFullProcessImageName(handle, 0, path, ref size) ? path.ToString(0, size) : null;
        }
        finally { CloseHandle(handle); }
    }

    IEnumerable<string> LastLogLines(int count)
    {
        try
        {
            var file = new DirectoryInfo(Path.Combine(serverDir, ".log")).GetFiles("*.log").OrderBy(f => f.LastWriteTime).LastOrDefault();
            if (file == null) return new string[0];
            using (var fs = new FileStream(file.FullName, FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
            using (var sr = new StreamReader(fs))
            {
                var lines = sr.ReadToEnd().Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries);
                return lines.Skip(Math.Max(0, lines.Length - count)).ToArray();
            }
        }
        catch { return new string[0]; }
    }

    static bool PortsBusy()
    {
        try
        {
            var listening = IPGlobalProperties.GetIPGlobalProperties().GetActiveTcpListeners();
            return listening.Any(ep => ServerTcpPorts.Contains(ep.Port));
        }
        catch { return false; }
    }

    static int[] BusyServerTcpPorts()
    {
        try
        {
            var listening = IPGlobalProperties.GetIPGlobalProperties().GetActiveTcpListeners();
            return ServerTcpPorts.Where(port => listening.Any(ep => ep.Port == port)).ToArray();
        }
        catch { return new int[0]; }
    }

    static List<PortOwner> ListeningPortOwners()
    {
        var owners = new List<PortOwner>();
        try
        {
            string output;
            RunHidden("netstat.exe", "-ano", null, 15000, out output);
            foreach (var line in output.Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries))
            {
                Match tcp = Regex.Match(line, @"^\s*TCP\s+(\S+):(\d+)\s+\S+\s+LISTENING\s+(\d+)\s*$");
                if (tcp.Success) { owners.Add(new PortOwner("TCP", tcp.Groups[1].Value, int.Parse(tcp.Groups[2].Value), int.Parse(tcp.Groups[3].Value))); continue; }
                Match udp = Regex.Match(line, @"^\s*UDP\s+(\S+):(\d+)\s+\S+\s+(\d+)\s*$");
                if (udp.Success) owners.Add(new PortOwner("UDP", udp.Groups[1].Value, int.Parse(udp.Groups[2].Value), int.Parse(udp.Groups[3].Value)));
            }
        }
        catch { }
        return owners;
    }

    static string ProcessNameOf(int pid)
    {
        try { return Process.GetProcessById(pid).ProcessName; }
        catch { return null; }
    }

    static IEnumerable<string> DescribePortOwners(string protocol, int port, List<PortOwner> owners)
    {
        foreach (var byPid in owners.Where(o => o.Protocol == protocol && o.Port == port).GroupBy(o => o.Pid))
        {
            string addresses = string.Join(", ", byPid.Select(o => o.Address).Distinct());
            string name = ProcessNameOf(byPid.Key);
            yield return protocol + " " + port + " (" + addresses + ")  -  PID " + byPid.Key + (name != null ? " " + name : ", process not found");
        }
    }

    static string DescribePortsInUse(string heading, int[] tcpPorts, int[] udpPorts)
    {
        var owners = ListeningPortOwners();
        var lines = new List<string> { heading };
        foreach (int port in tcpPorts)
        {
            var found = DescribePortOwners("TCP", port, owners).ToList();
            if (found.Count == 0) lines.Add("TCP " + port + "  -  owner not found");
            else lines.AddRange(found);
        }
        foreach (int port in udpPorts) lines.AddRange(DescribePortOwners("UDP", port, owners));
        return string.Join("\r\n", lines);
    }

    void RefreshPortsInUseDetail()
    {
        if (portsInUseLookupRunning) return;
        portsInUseLookupRunning = true;
        Task.Run(delegate
        {
            string detail = DescribePortsInUse("Ports the server needs are in use:", BusyServerTcpPorts(), ServerUdpPorts);
            try
            {
                BeginInvoke(new Action(delegate
                {
                    portsInUseLookupRunning = false;
                    if (!portsInUseShown) return;
                    portsInUseDetail = detail;
                    if (portsInUseTipControl != null) ShowPortsInUseTip(portsInUseTipControl);
                }));
            }
            catch (InvalidOperationException) { }
        });
    }

    void OnServerGroupMouseMove(object sender, MouseEventArgs e)
    {
        Control hovered = ((Control)sender).GetChildAtPoint(e.Location);
        bool overPortsInUseControl = portsInUseShown && (hovered == btnServer || hovered == btnResetDatabase || hovered == cboLang);
        if (!overPortsInUseControl) { HidePortsInUseTip(); return; }
        ShowPortsInUseTip(hovered);
    }

    void ShowPortsInUseTip(Control target)
    {
        string text;
        if (portsInUseDetail != null) text = portsInUseDetail;
        else text = "Looking up which programs hold the server ports...";
        if (target == portsInUseTipControl && text == portsInUseTipText) return;
        portsInUseTipControl = target;
        portsInUseTipText = text;
        portsInUseTip.Show(text, target.Parent, target.Left, target.Bottom + 2);
    }

    void HidePortsInUseTip()
    {
        if (portsInUseTipControl == null) return;
        portsInUseTip.Hide(portsInUseTipControl.Parent);
        portsInUseTipControl = null;
        portsInUseTipText = null;
    }

    void OnServerLogMouseMove(object sender, MouseEventArgs e)
    {
        int index = serverLog.GetCharIndexFromPosition(e.Location);
        Point charAt = serverLog.GetPositionFromCharIndex(index);
        bool onTextLine = e.Y >= charAt.Y && e.Y < charAt.Y + serverLog.Font.Height + 2;
        LogPortTip hit = onTextLine ? serverLogPortTips.FirstOrDefault(t => index >= t.Start && index < t.End) : null;
        if (hit == serverLogPortTipShown) return;
        HideServerLogPortTip();
        if (hit == null) return;
        serverLogPortTipShown = hit;
        portsInUseTip.Show(hit.Detail, serverLog, e.X + 12, e.Y + 20);
    }

    void HideServerLogPortTip()
    {
        if (serverLogPortTipShown == null) return;
        portsInUseTip.Hide(serverLog);
        serverLogPortTipShown = null;
    }

    void OnBrowseClick(object sender, EventArgs e)
    {
        BrowseFolder(txtGame);
    }

    void BrowseFolder(TextBox box)
    {
        using (var dialog = new FolderBrowserDialog { Description = "Select the folder you extracted the game to.", ShowNewFolderButton = false })
        {
            string current = CleanPath(box.Text);
            if (Directory.Exists(current)) dialog.SelectedPath = current;
            if (dialog.ShowDialog(this) == DialogResult.OK) box.Text = dialog.SelectedPath;
        }
        RefreshButtons();
    }

    async void PlayAccount(Account a)
    {
        string ip = txtIp.Text.Trim();
        string gameDir = CleanPath(txtGame.Text);
        SaveSettings(CleanPath(txtServerGame.Text), gameDir, ip, (string)cboLang.SelectedItem);
        if (Process.GetProcessesByName(GameProcName()).Length > 0) { ClientWarn("Close the game first, then click a character."); return; }
        updating = true;
        RefreshButtons();
        try
        {
            await Task.Run(() => Update(ip, gameDir));
        }
        catch (Exception ex)
        {
            ClientFail("Check: " + ex.Message);
            updating = false;
            resolvedFor = null;
            RefreshButtons();
            return;
        }
        updating = false;
        resolvedFor = null;
        RefreshButtons();
        StartGame(a);
    }

    void Update(string ip, string gameDir)
    {
        if (!Regex.IsMatch(ip, @"^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$")) throw new Exception("type the server's IP (it looks like 192.168.1.2).");
        string game = GameFolder();
        if (game == null) throw new Exception("the game was not found in \"" + gameDir + "\". Fix the Game folder.");
        string version = ServerVersion(ip);
        if (version == null) throw new Exception("no villains server at " + ip + ". Is the server running? Is the IP right? Same router / Wi-Fi?");
        LogBoldTo(clientLog, "Server " + ip + " version: " + version, Color.RoyalBlue);

        string pem = HttpGet("http://" + ip + "/cert.pem", 5000);
        if (pem == null) throw new Exception("cannot reach the server " + ip + ".");
        TrustServerCertificate(pem);
        ClientOk("Server certificate OK");

        string manifestText = HttpGet("http://" + ip + "/api/files/manifest", 15000);
        if (manifestText == null) throw new Exception("the server sent no file list.");
        var files = ParseManifest(manifestText);
        if (files.Count == 0) throw new Exception("the server's file list is empty.");
        ClientLog("Checking " + files.Count + " files...", Color.Black);

        int changed = 0, same = 0;
        foreach (var f in files)
        {
            string local = Path.Combine(game, f.Path.Replace('/', '\\'));
            if (File.Exists(local) && string.Equals(Sha256HexOfFile(local), f.Sha256, StringComparison.OrdinalIgnoreCase)) { same++; continue; }
            byte[] wireBytes = HttpGetBytes("http://" + ip + "/api/files/" + EscapePath(f.Path), 300000);
            if (wireBytes == null) throw new Exception("download failed: " + f.Path);
            byte[] bytes = f.IsGzip ? Gunzip(wireBytes) : wireBytes;
            if (bytes.LongLength != f.Size || !string.Equals(Sha256HexOfBytes(bytes), f.Sha256, StringComparison.OrdinalIgnoreCase)) throw new Exception("checksum mismatch after download: " + f.Path);
            Directory.CreateDirectory(Path.GetDirectoryName(local));
            File.WriteAllBytes(local, bytes);
            changed++;
            ClientLog("  updated " + f.Path, Color.Black);
        }
        updated = true;
        updatedIp = ip;
        ClientOk("Up to date (" + changed + " updated, " + same + " already current). Now click a character.");
        BeginInvoke(new Action(delegate { lblClient.Text = "Up to date (" + version + "). Click a character."; }));
    }

    static List<ManifestFile> ParseManifest(string json)
    {
        var list = new List<ManifestFile>();
        var rx = new Regex("\\{\\s*\"path\"\\s*:\\s*\"((?:[^\"\\\\]|\\\\.)*)\"\\s*,\\s*\"size\"\\s*:\\s*(\\d+)\\s*,\\s*\"sha256\"\\s*:\\s*\"([0-9a-fA-F]+)\"\\s*,\\s*\"gzip\"\\s*:\\s*(true|false)\\s*\\}");
        foreach (Match m in rx.Matches(json))
            list.Add(new ManifestFile(Regex.Unescape(m.Groups[1].Value), long.Parse(m.Groups[2].Value), m.Groups[3].Value, m.Groups[4].Value == "true"));
        return list;
    }

    void TrustServerCertificate(string pem)
    {
        string b64 = Regex.Replace(Regex.Replace(pem, "-----[^-]+-----", ""), @"\s", "");
        var cert = new X509Certificate2(Convert.FromBase64String(b64));
        var store = new X509Store(StoreName.Root, StoreLocation.LocalMachine);
        store.Open(OpenFlags.ReadWrite);
        try
        {
            foreach (var old in store.Certificates.Cast<X509Certificate2>().ToList())
                if (old.FriendlyName == ClientCertName && old.Thumbprint != cert.Thumbprint) store.Remove(old);
            bool owned = store.Certificates.Find(X509FindType.FindByThumbprint, cert.Thumbprint, false)
                .Cast<X509Certificate2>().Any(c => c.FriendlyName == ClientCertName);
            if (!owned)
            {
                cert.FriendlyName = ClientCertName;
                store.Add(cert);
            }
        }
        finally { store.Close(); }
    }

    void OnPlayClick(object sender, EventArgs e)
    {
        PlayAccount((Account)((Button)sender).Tag);
    }

    void OnConnectClick(object sender, EventArgs e)
    {
        string sn = txtSn.Text.Trim();
        if (!Regex.IsMatch(sn, @"^\d{1,9}$")) { ClientFail("Type an sn (up to 9 digits, like 000000003) next to Connect."); return; }
        sn = sn.PadLeft(9, '0');
        var known = accounts.FirstOrDefault(k => k.Sn == sn);
        PlayAccount(known ?? new Account(sn, "sn " + sn, SecondPasswordOf(sn)));
    }

    bool IsLaunchedGameRunning()
    {
        try { return launchedGame != null && !launchedGame.HasExited; }
        catch { return false; }
    }

    void OnShutdownClick(object sender, EventArgs e)
    {
        if (!IsLaunchedGameRunning()) { RefreshButtons(); return; }
        try
        {
            launchedGame.Kill();
            launchedGame.WaitForExit(5000);
            ClientOk("The " + GameExe() + " this launcher started was shut down.");
        }
        catch (Exception ex)
        {
            ClientFail("Shutdown of the " + GameExe() + " this launcher started failed: " + ex.Message);
        }
        RefreshButtons();
    }

    static string SecondPasswordOf(string sn)
    {
        return sn.Substring(sn.Length - 6);
    }

    async void StartGame(Account a)
    {
        string ip = txtIp.Text.Trim();
        string gameDir = CleanPath(txtGame.Text);
        SaveSettings(CleanPath(txtServerGame.Text), gameDir, ip, (string)cboLang.SelectedItem);
        playing = true;
        RefreshButtons();
        try
        {
            var game = await Task.Run(() => Play(a, ip, gameDir));
            if (game != null) { a.Game = game; launchedGame = game; }
        }
        catch (Exception ex)
        {
            ClientFail(a.Name + ": " + ex.Message);
        }
        playing = false;
        RefreshButtons();
    }

    Process Play(Account a, string ip, string gameDir)
    {
        if (!Regex.IsMatch(ip, @"^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$")) throw new Exception("type the server's IP in \"Server IP\" (it looks like 192.168.1.2).");
        if (!updated || updatedIp != ip) throw new Exception("click Check / Update first.");
        string exe = FindFile(gameDir, GameExe(), 4);
        if (exe == null) throw new Exception("the game was not found in \"" + gameDir + "\". Fix the Game folder at the top.");
        string game = Path.GetDirectoryName(exe);

        string launch = HttpGet("http://" + ip + "/sn/" + a.Sn, 5000);
        if (launch == null) throw new Exception("the server has no sn " + a.Sn + " (or it is not reachable).");
        BlockLeak(game);
        var proc = Process.Start(new ProcessStartInfo(exe, launch.Trim()) { WorkingDirectory = game, UseShellExecute = false });
        ClientOk(a.Name + " is starting. Second password: " + a.Password + "   (If the game closes right after login, click again.)");
        return proc;
    }

    void OnFormClosing(object sender, FormClosingEventArgs e)
    {
        if (server != null && !server.HasExited &&
            MessageBox.Show(this, "Closing this window stops the server. Close it?", "villains launcher", MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes)
        {
            e.Cancel = true;
            return;
        }
        closing = true;
        timer.Stop();
        try { if (server != null && !server.HasExited) server.Kill(); } catch { }
        StopStartedDatabase();
        CloseFirewall();
        if (leakRulesOn) ClearLeakBlock(false);
    }

    static string CleanPath(string s)
    {
        s = (s ?? "").Trim().Trim('"', '\'').Trim();
        return s.Length > 3 ? s.TrimEnd('\\') : s;
    }

    static string PsQuote(string s) { return s.Replace("'", "''"); }

    static string EscapePath(string path)
    {
        return string.Join("/", path.Split('/').Select(Uri.EscapeDataString));
    }

    static string ServerVersion(string ip)
    {
        string v = HttpGet("http://" + ip + "/villains/version", 5000);
        if (v == null) return null;
        v = v.Trim();
        return v.Length == 0 || v.Length > 40 ? null : v;
    }

    void LoadSettings()
    {
        try
        {
            if (!File.Exists(SettingsFile)) return;
            string json = File.ReadAllText(SettingsFile);
            string clientGameDir = JsonString(json, "gameDir");
            string serverGameDir = JsonString(json, "serverGameDir");
            string ip = JsonString(json, "serverIp");
            string lang = JsonString(json, "language");
            if (string.IsNullOrEmpty(serverGameDir)) serverGameDir = clientGameDir;
            if (!string.IsNullOrEmpty(serverGameDir)) txtServerGame.Text = serverGameDir;
            if (!string.IsNullOrEmpty(clientGameDir)) txtGame.Text = clientGameDir;
            if (!string.IsNullOrEmpty(ip)) txtIp.Text = ip;
            if (Languages.Contains(lang)) cboLang.SelectedItem = lang;
        }
        catch { }
    }

    static void SaveSettings(string serverGameDir, string clientGameDir, string ip, string lang)
    {
        try
        {
            File.WriteAllText(SettingsFile, "{\r\n  \"serverGameDir\": \"" + JsonEscape(serverGameDir) + "\",\r\n  \"gameDir\": \"" + JsonEscape(clientGameDir) +
                "\",\r\n  \"serverIp\": \"" + JsonEscape(ip) + "\",\r\n  \"language\": \"" + JsonEscape(lang) + "\"\r\n}\r\n");
        }
        catch { }
    }

    static string JsonString(string json, string name)
    {
        var m = Regex.Match(json, "\"" + name + "\"\\s*:\\s*\"((?:[^\"\\\\]|\\\\.)*)\"");
        return m.Success ? Regex.Unescape(m.Groups[1].Value) : null;
    }

    static string JsonEscape(string s) { return (s ?? "").Replace("\\", "\\\\").Replace("\"", "\\\""); }

    static string DetectLanIp()
    {
        try
        {
            using (var s = new Socket(AddressFamily.InterNetwork, SocketType.Dgram, ProtocolType.Udp))
            {
                s.Connect("8.8.8.8", 53);
                var ip = ((IPEndPoint)s.LocalEndPoint).Address.ToString();
                if (!ip.StartsWith("169.254.") && ip != "0.0.0.0") return ip;
            }
        }
        catch { }
        foreach (var nic in NetworkInterface.GetAllNetworkInterfaces())
        {
            if (nic.OperationalStatus != OperationalStatus.Up || nic.NetworkInterfaceType == NetworkInterfaceType.Loopback) continue;
            var props = nic.GetIPProperties();
            if (props.GatewayAddresses.Count == 0) continue;
            foreach (var u in props.UnicastAddresses)
                if (u.Address.AddressFamily == AddressFamily.InterNetwork && !u.Address.ToString().StartsWith("169.254.")) return u.Address.ToString();
        }
        return null;
    }

    static string FindFile(string folder, string name, int depth)
    {
        if (string.IsNullOrEmpty(folder) || !Directory.Exists(folder)) return null;
        var queue = new Queue<KeyValuePair<string, int>>();
        queue.Enqueue(new KeyValuePair<string, int>(folder, 0));
        while (queue.Count > 0)
        {
            var item = queue.Dequeue();
            string candidate = Path.Combine(item.Key, name);
            if (File.Exists(candidate)) return candidate;
            if (item.Value >= depth) continue;
            try
            {
                foreach (var sub in new DirectoryInfo(item.Key).GetDirectories())
                    if ((sub.Attributes & FileAttributes.ReparsePoint) == 0) queue.Enqueue(new KeyValuePair<string, int>(sub.FullName, item.Value + 1));
            }
            catch { }
        }
        return null;
    }

    static string FindNode()
    {
        var dirs = new List<string>();
        foreach (var scope in new[] { EnvironmentVariableTarget.Process, EnvironmentVariableTarget.Machine, EnvironmentVariableTarget.User })
            dirs.AddRange((Environment.GetEnvironmentVariable("Path", scope) ?? "").Split(';'));
        dirs.Add(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "nodejs"));
        foreach (var d in dirs)
        {
            try
            {
                if (d.Trim() == "") continue;
                string node = Path.Combine(Environment.ExpandEnvironmentVariables(d.Trim().Trim('"')), "node.exe");
                if (!File.Exists(node)) continue;
                string output;
                RunHidden(node, "--version", null, 15000, out output);
                var m = Regex.Match(output, @"v(\d+)\.(\d+)\.(\d+)");
                if (m.Success && new Version(int.Parse(m.Groups[1].Value), int.Parse(m.Groups[2].Value), int.Parse(m.Groups[3].Value)) >= MinNode) return node;
            }
            catch { }
        }
        return null;
    }

    void NodeMissing()
    {
        ServerFail("Node.js 24.22.1 or newer is missing. Install it, then open this launcher again: " + NodeDownload);
        BeginInvoke(new Action(delegate
        {
            if (MessageBox.Show(this, "Node.js is missing.\r\nOpen the download now?", "villains launcher", MessageBoxButtons.YesNo, MessageBoxIcon.Warning) == DialogResult.Yes)
                Process.Start(NodeDownload);
        }));
    }

    static string Sha256HexOfFile(string file)
    {
        using (var sha = SHA256.Create())
        using (var fs = File.OpenRead(file))
            return ToHex(sha.ComputeHash(fs));
    }

    static string Sha256HexOfBytes(byte[] bytes)
    {
        using (var sha = SHA256.Create())
            return ToHex(sha.ComputeHash(bytes));
    }

    static string ToHex(byte[] hash)
    {
        var sb = new StringBuilder(hash.Length * 2);
        foreach (var b in hash) sb.Append(b.ToString("x2"));
        return sb.ToString();
    }

    static string HttpGet(string url, int timeoutMs)
    {
        try
        {
            var req = (HttpWebRequest)WebRequest.Create(url);
            req.Proxy = null;
            req.Timeout = timeoutMs;
            req.ReadWriteTimeout = timeoutMs;
            using (var res = (HttpWebResponse)req.GetResponse())
            using (var sr = new StreamReader(res.GetResponseStream()))
                return sr.ReadToEnd();
        }
        catch { return null; }
    }

    static byte[] HttpGetBytes(string url, int timeoutMs)
    {
        try
        {
            var req = (HttpWebRequest)WebRequest.Create(url);
            req.Proxy = null;
            req.Timeout = timeoutMs;
            req.ReadWriteTimeout = timeoutMs;
            using (var res = (HttpWebResponse)req.GetResponse())
            using (var rs = res.GetResponseStream())
            using (var ms = new MemoryStream())
            {
                rs.CopyTo(ms);
                return ms.ToArray();
            }
        }
        catch { return null; }
    }

    static byte[] Gunzip(byte[] gzipBytes)
    {
        using (var gz = new GZipStream(new MemoryStream(gzipBytes), CompressionMode.Decompress))
        using (var ms = new MemoryStream())
        {
            gz.CopyTo(ms);
            return ms.ToArray();
        }
    }

    static int RunHidden(string file, string args, string workDir, int timeoutMs, out string output)
    {
        var psi = new ProcessStartInfo(file, args)
        {
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true
        };
        if (workDir != null) psi.WorkingDirectory = workDir;
        if (psi.EnvironmentVariables.ContainsKey("PSModulePath")) psi.EnvironmentVariables.Remove("PSModulePath");
        using (var p = Process.Start(psi))
        {
            var err = p.StandardError.ReadToEndAsync();
            string outText = p.StandardOutput.ReadToEnd();
            if (!p.WaitForExit(timeoutMs)) { try { p.Kill(); } catch { } output = outText; return -1; }
            output = outText + err.Result;
            return p.ExitCode;
        }
    }

    static int RunPowerShell(string script, int timeoutMs, out string output)
    {
        string encoded = Convert.ToBase64String(Encoding.Unicode.GetBytes(script));
        string ps = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), @"WindowsPowerShell\v1.0\powershell.exe");
        return RunHidden(ps, "-NoProfile -NonInteractive -ExecutionPolicy Bypass -EncodedCommand " + encoded, null, timeoutMs, out output);
    }

    const string ServerSetupScript = @"
$ErrorActionPreference = 'Stop'
try {
    try { Import-Module Microsoft.PowerShell.Security -ErrorAction Stop } catch { }
    $ip = '__IP__'; $dir = '__DIR__'; $node = '__NODE__'; $srcds = '__SRCDS__'
    $CertName = 'villains LAN server certificate (tw 261001)'
    $Group = 'vds-launcher-server'
    $HostNames = 'api.nexon.io', 'public.api.nexon.com', 'config.na.nexon.com', 'external-api.cem.nexon.com',
        'twheroes.arenadownload.nexon.com', 'tw.patch.mabinogiheroes.beanfun.com', 'ccu-edge.nexon.io', 'tw-sso.nexon.io',
        'psm-log.ngs.nexon.com', 'heroes-shop.tw.nexon.com', 'heroes-shop-tw.nexon.com', 'tt-api.ngs.nexon.com',
        '68bd384lrg.execute-api.ap-northeast-1.amazonaws.com', 'cr-asia.nexon.co.kr', 'localhost'
    $pass = 'server_261001-lan-cert'
    if ((Get-Content -LiteralPath (Join-Path $dir 'src\Program.js') -Raw) -match 'CERT_PFX_PASSPHRASE\s*=\s*""([^""]+)""') { $pass = $Matches[1] }
    $pfx = Join-Path $dir 'cert.pfx'; $pem = Join-Path $dir 'cert.pem'
    $cert = Get-ChildItem Cert:\LocalMachine\My | Where-Object { $_.FriendlyName -eq $CertName } | Sort-Object NotAfter -Descending | Select-Object -First 1
    $ok = $false
    if ($cert -and $cert.Subject -eq ""CN=$ip"" -and $cert.NotAfter -gt (Get-Date).AddDays(30) -and (Test-Path -LiteralPath $pfx) -and (Test-Path -LiteralPath $pem)) {
        try { $ok = ([Security.Cryptography.X509Certificates.X509Certificate2]::new($pem).Thumbprint -eq $cert.Thumbprint) } catch { }
    }
    Get-ChildItem Cert:\LocalMachine\Root | Where-Object { $_.FriendlyName -eq $CertName } | ForEach-Object { Remove-Item -LiteralPath $_.PSPath }
    if ($ok) { 'CERT OK' } else {
        Get-ChildItem Cert:\LocalMachine\My | Where-Object { $_.FriendlyName -eq $CertName } | ForEach-Object { Remove-Item -LiteralPath $_.PSPath -DeleteKey }
        $san = ""2.5.29.17={text}IPAddress=$ip&"" + (($HostNames | ForEach-Object { ""DNS=$_"" }) -join '&')
        $cert = New-SelfSignedCertificate -Subject ""CN=$ip"" -FriendlyName $CertName -CertStoreLocation Cert:\LocalMachine\My -KeyAlgorithm RSA -KeyLength 2048 -HashAlgorithm SHA256 -KeyExportPolicy Exportable -NotAfter (Get-Date).AddYears(5) -TextExtension @($san)
        $null = Export-PfxCertificate -Cert $cert -FilePath $pfx -Password (ConvertTo-SecureString $pass -AsPlainText -Force)
        $b64 = [Convert]::ToBase64String($cert.RawData) -replace '.{64}', ""`$0`n""
        [IO.File]::WriteAllText($pem, ""-----BEGIN CERTIFICATE-----`n$($b64.TrimEnd())`n-----END CERTIFICATE-----`n"")
        'CERT NEW'
    }
    foreach ($r in @(Get-NetFirewallRule -Group $Group -ErrorAction SilentlyContinue)) { Remove-NetFirewallRule -Name $r.Name }
    $null = New-NetFirewallRule -Name 'vds-launcher-server-tcp' -DisplayName 'vds-launcher-server-tcp' -Group $Group -Direction Inbound -Action Allow -Program $node -Protocol TCP -LocalPort 80, 443, 8913, 47611, 27015, 27003, 27005, 28018 -RemoteAddress LocalSubnet -Profile Any
    $null = New-NetFirewallRule -Name 'vds-launcher-server-udp' -DisplayName 'vds-launcher-server-udp' -Group $Group -Direction Inbound -Action Allow -Program $node -Protocol UDP -LocalPort 29036 -RemoteAddress LocalSubnet -Profile Any
    if ($srcds) { $null = New-NetFirewallRule -Name 'vds-launcher-server-pvp' -DisplayName 'vds-launcher-server-pvp' -Group $Group -Direction Inbound -Action Allow -Program $srcds -Protocol UDP -LocalPort 26000-26002 -RemoteAddress LocalSubnet -Profile Any }
    foreach ($p in @($node, $srcds)) {
        if (-not $p) { continue }
        Get-NetFirewallApplicationFilter | Where-Object { [Environment]::ExpandEnvironmentVariables(""$($_.Program)"") -eq $p } | Get-NetFirewallRule |
            Where-Object { ""$($_.Direction)"" -eq 'Inbound' -and ""$($_.Action)"" -eq 'Block' } |
            ForEach-Object { Remove-NetFirewallRule -Name $_.Name; ""UNBLOCKED $($_.DisplayName)"" }
    }
    'FIREWALL OK'
} catch {
    ""ERROR: $($_.Exception.Message)""
    exit 1
}
";

    static IntPtr KillOnCloseJob(Process proc)
    {
        IntPtr job = CreateJobObject(IntPtr.Zero, null);
        var info = new JOBOBJECT_EXTENDED_LIMIT_INFORMATION();
        info.BasicLimitInformation.LimitFlags = 0x2000;
        int size = Marshal.SizeOf(typeof(JOBOBJECT_EXTENDED_LIMIT_INFORMATION));
        IntPtr ptr = Marshal.AllocHGlobal(size);
        try
        {
            Marshal.StructureToPtr(info, ptr, false);
            SetInformationJobObject(job, 9, ptr, (uint)size);
            AssignProcessToJobObject(job, proc.Handle);
        }
        finally { Marshal.FreeHGlobal(ptr); }
        return job;
    }

    [StructLayout(LayoutKind.Sequential)]
    struct JOBOBJECT_BASIC_LIMIT_INFORMATION
    {
        public long PerProcessUserTimeLimit, PerJobUserTimeLimit;
        public uint LimitFlags;
        public UIntPtr MinimumWorkingSetSize, MaximumWorkingSetSize;
        public uint ActiveProcessLimit;
        public UIntPtr Affinity;
        public uint PriorityClass, SchedulingClass;
    }

    [StructLayout(LayoutKind.Sequential)]
    struct IO_COUNTERS
    {
        public ulong ReadOperationCount, WriteOperationCount, OtherOperationCount, ReadTransferCount, WriteTransferCount, OtherTransferCount;
    }

    [StructLayout(LayoutKind.Sequential)]
    struct JOBOBJECT_EXTENDED_LIMIT_INFORMATION
    {
        public JOBOBJECT_BASIC_LIMIT_INFORMATION BasicLimitInformation;
        public IO_COUNTERS IoInfo;
        public UIntPtr ProcessMemoryLimit, JobMemoryLimit, PeakProcessMemoryUsed, PeakJobMemoryUsed;
    }

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] static extern IntPtr CreateJobObject(IntPtr attributes, string name);
    [DllImport("kernel32.dll")] static extern bool SetInformationJobObject(IntPtr job, int infoClass, IntPtr info, uint length);
    [DllImport("kernel32.dll")] static extern bool AssignProcessToJobObject(IntPtr job, IntPtr process);
    [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr handle);
    const int ProcessQueryLimitedInformation = 0x1000;
    [DllImport("kernel32.dll")] static extern IntPtr OpenProcess(int access, bool inheritHandle, int processId);
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] static extern bool QueryFullProcessImageName(IntPtr process, int flags, StringBuilder path, ref int size);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr SendMessage(IntPtr hWnd, int msg, IntPtr wParam, string lParam);
}
