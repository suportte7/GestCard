<!DOCTYPE html>
<html lang="pt-BR" data-theme="midnight"><head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <!-- Configurações do App Instalável (PWA) -->
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black">
    <meta name="apple-mobile-web-app-title" content="GestCard">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    <meta name="theme-color" content="#000000">
    <link rel="manifest" href="manifest.json">
    <link rel="icon" href="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f59e0b' rx='20'/%3E%3Ctext x='50' y='65' font-size='45' text-anchor='middle' fill='white' font-family='sans-serif' font-weight='bold'%3ECC%3C/text%3E%3C/svg%3E">
    
    <title>GestCard</title>
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet">
    <style>
        /* TEMAS COM CORES SUAVES */
        :root {
            --bg: #0f0f0f; --surface: #1a1a1a; --text: #e5e5e5; --text-light: #888888;
            --primary: #f59e0b; --danger: #ef4444; --success: #10b981; --border: #2a2a2a;
            font-size: 14px;
        }
        [data-theme="nubank"] { --bg: #f5f6f8; --surface: #ffffff; --text: #1f1f1f; --text-light: #6b7280; --primary: #820ad1; --danger: #e11d48; --success: #16a34a; --border: #e5e7eb; }
        [data-theme="dracula"] { --bg: #282a36; --surface: #44475a; --text: #f8f8f2; --text-light: #bd93f9; --primary: #50fa7b; --danger: #ff5555; --success: #50fa7b; --border: #6272a4; }
        [data-theme="ocean"] { --bg: #eff6ff; --surface: #ffffff; --text: #172554; --text-light: #64748b; --primary: #2563eb; --danger: #ef4444; --success: #059669; --border: #bfdbfe; }
        [data-theme="midnight"] { --bg: #0f172a; --surface: #1e293b; --text: #f8fafc; --text-light: #94a3b8; --primary: #c084fc; --danger: #f43f5e; --success: #10b981; --border: #334155; }
        /* + 11 temas escuros e claros */
        [data-theme="ambar"] { --bg: #0f0f0f; --surface: #1a1a1a; --text: #e5e5e5; --text-light: #888888; --primary: #f59e0b; --danger: #ef4444; --success: #10b981; --border: #2a2a2a; }
        [data-theme="floresta"] { --bg: #0c1a14; --surface: #14291f; --text: #ecfdf5; --text-light: #8fb5a0; --primary: #34d399; --danger: #fb7185; --success: #4ade80; --border: #1f3d2f; }
        [data-theme="ameixa"] { --bg: #1c0f1a; --surface: #2b1727; --text: #fdf2f8; --text-light: #d8a7cf; --primary: #f472b6; --danger: #f87171; --success: #34d399; --border: #44243d; }
        [data-theme="cobre"] { --bg: #1c1210; --surface: #2a1d19; --text: #fef3ec; --text-light: #c9a58f; --primary: #fb923c; --danger: #ef4444; --success: #22c55e; --border: #43302a; }
        [data-theme="neon"] { --bg: #0a0a1a; --surface: #14143a; --text: #e0e7ff; --text-light: #8b8bd9; --primary: #22d3ee; --danger: #ff4d8d; --success: #4ade80; --border: #2a2a6a; }
        [data-theme="lagoa"] { --bg: #06191d; --surface: #0d2a31; --text: #e6fbff; --text-light: #7fb7c2; --primary: #2dd4bf; --danger: #fb7185; --success: #4ade80; --border: #164650; }
        [data-theme="menta"] { --bg: #f0fdf6; --surface: #ffffff; --text: #0f2a1d; --text-light: #5b7a6a; --primary: #059669; --danger: #dc2626; --success: #16a34a; --border: #c9e8d6; }
        [data-theme="algodao"] { --bg: #fff1e9; --surface: #fffaf7; --text: #512b25; --text-light: #a87568; --primary: #e88965; --danger: #c2413b; --success: #25845a; --border: #f0c8b8; }
        [data-theme="areia"] { --bg: #faf5eb; --surface: #fffdf8; --text: #2b2113; --text-light: #7a6a52; --primary: #b45309; --danger: #dc2626; --success: #15803d; --border: #e8dcc3; }
        [data-theme="lavanda"] { --bg: #f5f3ff; --surface: #ffffff; --text: #1e1b3a; --text-light: #6b6890; --primary: #6d28d9; --danger: #e11d48; --success: #16a34a; --border: #ddd6fe; }
        [data-theme="papel"] { --bg: #ffffff; --surface: #f4f4f5; --text: #09090b; --text-light: #52525b; --primary: #1d4ed8; --danger: #dc2626; --success: #15803d; --border: #d4d4d8; }
        [data-theme="grafite"] { --bg: #121212; --surface: #1e1e1e; --text: #eaeaea; --text-light: #9a9a9a; --primary: #38bdf8; --danger: #fb7185; --success: #34d399; --border: #2c2c2c; }
        [data-theme="vinho"] { --bg: #1b080c; --surface: #321018; --text: #fff0f0; --text-light: #d49aa2; --primary: #e05a67; --danger: #ff6b6b; --success: #69d6a5; --border: #57202b; }
        [data-theme="petroleo"] { --bg: #0b1915; --surface: #142a22; --text: #eaf8ee; --text-light: #91b7a0; --primary: #a3c94b; --danger: #f07167; --success: #55c995; --border: #294638; }
        [data-theme="solar"] { --bg: #fffbe6; --surface: #fffef8; --text: #3f2b06; --text-light: #8b6918; --primary: #b7791f; --danger: #dc2626; --success: #15803d; --border: #e8cf72; }
        [data-theme="sakura"] { --bg: #fdf2f8; --surface: #fff7fb; --text: #501b3b; --text-light: #a66b91; --primary: #9d174d; --danger: #e11d48; --success: #15803d; --border: #e9a8c9; }
        /* temas claros: textos sobre a cor principal e barra de baixo clara */
        [data-tone="claro"] .parc-badge, [data-tone="claro"] .btn-primary, [data-tone="claro"] .dock-main { color: #fff; }
        [data-tone="claro"] .dock { background: rgba(255, 255, 255, 0.95); border: 1px solid var(--border); }

        /* Comportamento de app nativo: sem puxar-para-atualizar, sem zoom por toque duplo, respeita o entalhe do celular */
        html, body { overscroll-behavior-y: none; overscroll-behavior-x: none; }
        html { -webkit-text-size-adjust: 100%; }
        body { touch-action: manipulation; -webkit-touch-callout: none; padding-left: env(safe-area-inset-left); padding-right: env(safe-area-inset-right); }
        .app-container { padding-top: calc(8px + env(safe-area-inset-top)); }
        .dock-wrapper { bottom: calc(12px + env(safe-area-inset-bottom)) !important; }
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background-color: var(--bg); color: var(--text); margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; overflow-x: hidden; }
        .app-container { max-width: 760px; margin: 0 auto; padding: 8px 8px 90px; box-sizing: border-box; }
        
        .theme-btn { position: absolute; top: 10px; right: 10px; width: 32px; height: 32px; border-radius: 8px; background: var(--surface); color: var(--primary); display: flex; justify-content: center; align-items: center; cursor: pointer; border: 1px solid var(--border); z-index: 100; transition: 0.2s;}
        
        .brand-line { display:flex; align-items:center; gap:8px; margin-bottom:2px; }
        .brand-mark { width:26px; height:26px; border-radius:6px; background:var(--primary); color:var(--bg); display:flex; align-items:center; justify-content:center; font-weight: bold; font-size: 0.8rem;}
        .brand-name { font-size:0.75rem; letter-spacing:.08em; text-transform:uppercase; color:var(--text-light); font-weight:800; display: flex; align-items: center; gap: 6px;}
        .v-badge { font-size: 0.55rem; background: var(--surface); border: 1px solid var(--border); padding: 2px 6px; border-radius: 4px; color: var(--text-light); font-weight: normal;}
        
        .cloud-status { display: flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 11px; font-size: 1rem; color: var(--text-light); transition: 0.3s; cursor: pointer;}
        .cloud-status.synced { color: var(--success); }
        .cloud-status.offline { color: var(--danger); }
        .cloud-status.sem-nuvem { color: var(--text-light); opacity: 0.55; }

        .ajuste-btn { position: absolute; top: 10px; right: 50px; width: 32px; height: 32px; box-sizing: border-box; border-radius: 8px; background: var(--surface); color: var(--primary); display: flex; justify-content: center; align-items: center; cursor: pointer; border: 1px solid var(--border); z-index: 100; }
        .ajuste-btn.ativo { border-color: var(--primary); background: rgba(245,158,11,.12); }
        .aj-linha { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 0.85rem; cursor: pointer; }
        .aj-linha input[type=checkbox] { width: 20px; height: 20px; accent-color: var(--primary); flex: none; }
        .aj-hora { width: auto !important; padding: 8px !important; margin: 0 !important; }
        .page-header { position:relative; padding: 4px 50px 10px 0; }
        .page-header h2 { font-size:1.2rem; margin:0 0 2px; font-weight: 700; letter-spacing:-.02em; }
        .page-header p { margin:0; color:var(--text-light); font-size:0.75rem; }

        .section-label { font-size:0.65rem; letter-spacing:.08em; text-transform:uppercase; font-weight:800; color:var(--primary); margin: 12px 0 6px; }
        .card { background: var(--surface); border-radius: 12px; padding: 10px; margin-bottom: 10px; border: 1px solid var(--border); box-shadow: 0 2px 8px rgba(0,0,0,0.02); }
        .helper { font-size:0.75rem; color:var(--text-light); line-height:1.3; margin-top: 0; margin-bottom: 10px;}
        
        .metric-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; margin-bottom:10px; }
        .metric { min-height:40px; display:flex; flex-direction:column; justify-content:center; border-radius:10px; background:var(--surface); border:1px solid var(--border); padding:6px 8px; text-align: center; }
        .metric small { text-transform:uppercase; font-size:0.55rem; font-weight:800; color:var(--text-light); margin-bottom:2px;}
        .metric strong { font-size:0.9rem; }
        .metric:first-child { border-top:2px solid var(--primary); }
        .metric:nth-child(2) { border-top:2px solid var(--success); }
        .metric:nth-child(3) { border-top:2px solid var(--danger); }

        .cat-badge { padding: 2px 4px; border-radius: 4px; font-size: 0.55rem; font-weight: 700; background: var(--bg); border: 1px solid var(--border); color: var(--text-light); display: inline-flex; align-items: center; margin-top:3px;}
        .parc-badge { background: var(--primary); color: #000; padding: 1px 4px; border-radius: 4px; font-size: 0.6rem; font-weight: 800; margin-left: 4px; display: inline-block;}
        [data-theme="nubank"] .parc-badge, [data-theme="ocean"] .parc-badge { color: #fff; }

        .tree-card { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; margin-bottom: 4px; overflow: hidden; transition: 0.2s; }
        .tree-header { padding: 5px 10px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; font-size: 0.85rem; font-weight: 600; }
        .tree-person-info { display: flex; align-items: center; gap: 8px; }
        .avatar { width: 20px; height: 20px; border-radius: 4px; background: var(--bg); color: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.6rem; border: 1px solid var(--border); }
        .tree-body { display: none; background: var(--bg); padding: 2px 8px 8px; border-top: 1px solid var(--border);}
        .tree-card.open > .tree-body { display: block; }
        
        .sub-tree-card { background: var(--surface); border: 1px solid var(--border); border-radius: 6px; margin-top: 4px; overflow: hidden; transition: 0.2s;}
        .sub-tree-header { padding: 4px 8px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; font-size: 0.75rem; font-weight: 600; color: var(--text-light);}
        .sub-tree-body { display: none; background: var(--bg); padding: 0 8px; border-top: 1px dashed var(--border);}
        .sub-tree-card.open > .sub-tree-body { display: block; }

        .t-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 4px; border-bottom: 1px solid var(--border); font-size: 0.8rem; cursor: pointer;}
        .t-row:last-child { border-bottom: none; }
        .t-desc { flex: 1; padding-right: 8px;}
        .t-desc strong { display: block; color: var(--text); margin-bottom: 1px; font-size: 0.8rem;}
        .t-desc span { color: var(--text-light); font-size: 0.65rem; display: block; margin-top:1px;}
        .t-val { font-weight: bold; font-size: 0.8rem; text-align: right; flex-shrink: 0;}
        .t-val.desp { color: var(--danger); }
        .t-val.pag { color: var(--success); }

        .dash-tabs { display: flex; gap: 6px; margin-bottom: 10px; background: var(--surface); padding: 4px; border-radius: 8px; border: 1px solid var(--border);}
        .dash-tab-btn { flex: 1; padding: 6px; border: none; background: transparent; color: var(--text-light); font-weight: 700; border-radius: 6px; cursor: pointer; font-size: 0.75rem;}
        .dash-tab-btn.active { background: var(--primary); color: var(--bg); }

        .form-group { margin-bottom: 12px; width: 100%; box-sizing: border-box;}
        .form-group label { display: block; font-size: 0.7rem; margin-bottom: 4px; font-weight: 800; color: var(--text-light); text-transform: uppercase; text-align: center; letter-spacing: 0.05em;}
        .form-input { width: 100%; padding: 12px; border: 2px solid var(--border); border-radius: 10px; font-size: 1rem; font-weight: 700; background: var(--bg); color: var(--text); outline: none; box-sizing: border-box; text-align: center; transition: 0.2s; }
        .form-input:focus { border-color: var(--primary); background: var(--surface); }
        .up-text { text-transform: uppercase; }
        
        .input-destaque-despesa { font-size: 1.4rem !important; color: var(--danger) !important; font-weight: 900 !important; padding: 14px 10px !important; border-color: rgba(239,68,68,0.3) !important; background: rgba(239,68,68,0.05) !important; }
        .input-destaque-receita { font-size: 1.4rem !important; color: var(--success) !important; font-weight: 900 !important; padding: 14px 10px !important; border-color: rgba(16,185,129,0.3) !important; background: rgba(16,185,129,0.05) !important; }
        .input-destaque-cartao { font-size: 1.1rem !important; color: var(--primary) !important; border-color: var(--primary) !important; }

        .comprovante-btn { padding: 12px; border: 2px dashed var(--primary); background: rgba(245, 158, 11, 0.05); color: var(--primary); border-radius: 10px; text-align: center; cursor: pointer; font-weight: bold; font-size: 0.85rem; text-transform: uppercase; display: flex; align-items: center; justify-content: center; gap: 6px; transition: 0.2s;}
        .img-preview { width: 100%; max-height: 200px; object-fit: contain; border-radius: 10px; margin-top: 8px; display: none; border: 2px solid var(--border); background: #000; }

        .date-custom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; background: var(--surface); padding: 10px; border-radius: 10px; border: 1px solid var(--primary);}
        .date-custom-grid input[type="date"] { width: 100%; padding: 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.85rem; text-align: center;}

        .chip-container { display:flex; gap:6px; overflow-x:auto; padding-bottom:4px; margin-bottom:8px; scrollbar-width: none; }
        .chip-container::-webkit-scrollbar { display: none; }
        .chip-filtro { padding: 4px 12px; border-radius: 14px; background: var(--surface); border: 1px solid var(--border); font-size: 0.75rem; white-space: nowrap; color: var(--text-light); cursor: pointer; transition: 0.2s; font-weight: 600;}
        .chip-filtro.active { border-color: var(--primary); color: var(--primary); background: rgba(245,158,11,0.1); }

        .btn { padding: 12px 14px; border: none; border-radius: 10px; font-size: 0.95rem; font-weight: 800; cursor: pointer; width: 100%; display: flex; align-items: center; justify-content: center; gap: 6px; transition: 0.1s; box-sizing: border-box; text-transform: uppercase;}
        .btn-primary { background: var(--primary); color: #000; }
        [data-theme="nubank"] .btn-primary, [data-theme="ocean"] .btn-primary { color: #fff; }
        .btn-success { background: var(--success); color: white; }
        .btn-danger { background: var(--danger); color: white; }
        .btn-outline { background: transparent; border: 2px solid var(--border); color: var(--text); }
        .btn-small { padding: 6px 10px; font-size: 0.75rem; border-radius: 6px; border: 1px solid var(--border); background: var(--bg); color: var(--text); cursor: pointer; font-weight: bold; text-transform: uppercase;}
        
        .dock-wrapper { position: fixed; bottom: 12px; left: 50%; transform: translateX(-50%); z-index: 1000; display: flex; justify-content: center; pointer-events: none; width: 100%;}
        .dock { display: flex; align-items: center; justify-content: space-between; background: rgba(20, 20, 20, 0.95); backdrop-filter: blur(10px); border-radius: 30px; padding: 4px 16px; width: min(420px, calc(100vw - 20px)); height: 56px; box-sizing: border-box; border: 1px solid rgba(255,255,255,0.1); pointer-events: all;}
        [data-theme="nubank"] .dock { background: rgba(255, 255, 255, 0.95); border: 1px solid var(--border); }
        .dock-main { order: 2; width: 44px; height: 44px; border-radius: 22px; background: var(--primary); color: #000; border: none; cursor: pointer; display: flex; justify-content: center; align-items: center; flex-shrink: 0; box-shadow: 0 4px 10px rgba(0,0,0,0.15);}
        [data-theme="nubank"] .dock-main { color: #fff;}
        .dock-item { color: var(--text-light); width: 40px; height: 40px; border-radius: 12px; display: flex; justify-content: center; align-items: center; cursor: pointer; }
        .dock-item.active-icon { background: rgba(245,158,11,.1); color: var(--primary); }
        
        .calendar-header { display: flex; justify-content: center; align-items: center; gap: 15px; margin-bottom: 10px; background: var(--bg); padding: 8px; border-radius: 8px; border: 1px solid var(--border); position: relative;}
        .cal-nav-btn { position: absolute; background: var(--surface); border: 1px solid var(--border); color: var(--primary); width: 30px; height: 30px; border-radius: 6px; display: flex; justify-content: center; align-items: center; cursor: pointer; }
        .calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
        .cal-day-header { text-align: center; font-size: 0.6rem; font-weight: bold; color: var(--text-light); text-transform: uppercase; margin-bottom: 4px;}
        .cal-day { background: var(--surface); border: 1px solid var(--border); border-radius: 6px; min-height: 40px; padding: 3px; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; position: relative;}
        .cal-day.empty { background: transparent; border-color: transparent; pointer-events: none;}
        .cal-day.has-data { border-color: var(--primary); background: var(--bg); }
        .cal-day.selected { border-color: var(--success); background: rgba(16, 185, 129, 0.1); }
        .c-date { font-size: 0.7rem; font-weight: bold; color: var(--text-light); }
        .cal-day.has-data .c-date { color: var(--primary); }
        .c-val { font-size: 0.55rem; font-weight: 800; color: var(--danger); text-align: right; word-break: break-all; line-height:1;}
        .dia-detalhe { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px; margin-top: 10px; display: none; }
        .dia-detalhe.open { display: block; animation: fadeIn 0.2s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }

        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(6px); z-index: 1500; opacity: 0; pointer-events: none; transition: 0.2s; }
        .modal-overlay.open { opacity: 1; pointer-events: all; }
        .modal { position: fixed; bottom: -100%; left: 0; width: 100%; max-height: 90vh; overflow-y: auto; background: var(--surface); border-radius: 24px 24px 0 0; z-index: 2000; transition: 0.3s cubic-bezier(0.25, 1, 0.5, 1); padding: 16px 16px 30px; box-sizing: border-box; box-shadow: 0 -12px 40px rgba(0,0,0,.25); padding-bottom: calc(24px + env(safe-area-inset-bottom));}
        .modal.open { bottom: 0; }
        .modal-drag { width: 44px; height: 5px; background: var(--border); border-radius: 3px; margin: 0 auto 12px; }
        .modal-close-btn { position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 15px; background: var(--bg); border: 1px solid var(--border); color: var(--text); display: flex; justify-content: center; align-items: center; cursor: pointer; z-index: 10;}
        .modal-tabs { display: flex; gap: 8px; margin-bottom: 20px; background: var(--bg); padding: 6px; border-radius: 14px; position: sticky; top: 0; z-index: 2;}
        .tab-btn { flex: 1; padding: 12px 6px; border: none; background: transparent; color: var(--text-light); font-weight: 800; text-transform: uppercase; border-radius: 10px; cursor: pointer; font-size:0.75rem;}
        .tab-btn.active { background: var(--surface); color: var(--text); box-shadow: 0 4px 20px rgba(0,0,0,.10); }

        .check-item { display: flex; align-items: center; gap: 10px; padding: 8px; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 4px; background: var(--bg); cursor: pointer; user-select: none;}
        .check-item.selected { border-color: var(--primary); background: rgba(245,158,11,0.05); }
        .check-mark { width: 18px; height: 18px; border-radius: 4px; border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; flex: none; color: transparent; }
        .check-item.selected .check-mark { background: var(--primary); border-color: var(--primary); color: var(--bg); }
        
        .box-correcao { background: var(--bg); padding: 10px; border-radius: 8px; border: 1px solid var(--border); margin-bottom: 10px;}
        .box-title { font-weight: 800; font-size: 0.7rem; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em; text-align: center;}

        .calc-modal { position: fixed; bottom: 0; left: 0; width: 100%; background: var(--surface); z-index: 2500; border-radius: 20px 20px 0 0; padding: 20px; box-sizing: border-box; box-shadow: 0 -5px 25px rgba(0,0,0,0.3); transform: translateY(100%); transition: 0.3s; }
        .calc-modal.open { transform: translateY(0); }
        .calc-btn { padding: 16px; font-size: 1.3rem; border-radius: 14px; font-weight: bold; border: 1px solid var(--border); background: var(--bg); color: var(--text); }
        
        .edicao-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
        .pagador-block { background: var(--surface); padding: 14px; border-radius: 14px; border: 2px solid var(--border); margin-bottom: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); }

        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
        
        /* LOGIN & PIN */
        #tela-lock { position: fixed; inset: 0; background: var(--bg); z-index: 999999; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px;}
        .login-box { width: 100%; max-width: 300px; background: var(--surface); padding: 20px; border-radius: 16px; border: 1px solid var(--border); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }

        #toast-app { position: fixed; left: 50%; bottom: calc(24px + env(safe-area-inset-bottom)); transform: translate(-50%, 30px); opacity: 0; pointer-events: none; z-index: 99999; max-width: 90vw; padding: 14px 20px; border-radius: 14px; font-weight: 700; font-size: .95rem; color: #fff; background: var(--success); box-shadow: 0 12px 40px rgba(0,0,0,.25); transition: 0.3s; text-align: center; }
        #toast-app.erro { background: var(--danger); }
        #toast-app.show { opacity: 1; transform: translate(-50%, 0); }
    
        /* ===== Menus que abrem e fecham ===== */
        .acc-card { padding: 0 !important; }
        .acc-head { display: flex; align-items: center; gap: 8px; padding: 9px 10px; cursor: pointer; font-size: 0.9rem; font-weight: 800; user-select: none; }
        .acc-head > .material-icons-outlined:first-child { color: var(--primary); font-size: 1.15rem; }
        .acc-title { flex: 1; }
        .acc-chev { color: var(--text-light); transition: transform .2s; }
        .acc-card.open .acc-chev { transform: rotate(180deg); }
        .acc-body { display: none; padding: 0 10px 10px; border-top: 1px dashed var(--border); padding-top: 8px; }
        .acc-card.open .acc-body { display: block; }
        /* ===== Tela de bloqueio ===== */
        #tela-bloqueio { display: none; position: fixed; inset: 0; z-index: 999990; background: var(--bg); color: var(--text); flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 20px; box-sizing: border-box; }
        .pin-dots { display: flex; gap: 14px; margin: 4px 0; }
        .pin-dots span { width: 14px; height: 14px; border-radius: 7px; border: 2px solid var(--primary); }
        .pin-dots span.on { background: var(--primary); }
        .pin-pad { display: grid; grid-template-columns: repeat(3, 72px); gap: 10px; }
        .pin-key { height: 56px; border-radius: 16px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font-size: 1.3rem; font-weight: 800; cursor: pointer; }
        .pin-key:active { background: var(--primary); color: #000; }
        .pin-erro { animation: tremer .3s; } @keyframes tremer { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
        .cal-lista-dia { font-size: .68rem; font-weight: 800; color: var(--text-light); margin: 6px 0 1px; padding-bottom: 1px; border-bottom: 1px dashed var(--border); text-transform: uppercase; }
        /* ===== Visual mais compacto (menos espaço entre linhas) ===== */
        .card { padding: 8px 10px; margin-bottom: 6px; }
        .form-group { margin-bottom: 8px; }
        .form-input { padding: 9px 10px; }
        .btn { padding: 10px 12px; }
        .t-row { padding: 4px 4px; }
        .t-desc strong { margin-bottom: 0; }
        .section-label { margin: 8px 0 4px; }
        .helper { margin-bottom: 6px; }
        .aj-linha { padding: 6px 0; }
        .tree-header { padding: 4px 10px; }
        /* Visão por pessoa: linhas dos lançamentos de cada cartão bem juntinhas */
        .sub-tree-card { margin-top: 3px; }
        .sub-tree-header { padding: 3px 8px; }
        .sub-tree-body .t-row { padding: 2px 4px; }
        .sub-tree-body .t-desc strong { line-height: 1.15; }
        .sub-tree-body .t-desc span { margin-top: 0; line-height: 1.15; }
        .sub-tree-body .cat-badge { padding-top: 0; padding-bottom: 0; line-height: 1.25; margin-top: 0; margin-bottom: 0; vertical-align: middle; }
        /* Visão: ainda mais compacta (pessoas, cartões e faturas) */
        .tree-card { margin-bottom: 2px; }
        .tree-header { padding: 2px 10px; font-size: 0.82rem; }
        .tree-body { padding: 0 6px 4px; }
        .tree-person-info { gap: 6px; }
        .sub-tree-card { margin-top: 2px; }
        .sub-tree-header { padding: 2px 8px; }
        .sub-tree-body { padding: 0 6px; }
        .sub-tree-body .t-row { padding: 1px 4px; }
        .sub-tree-body .t-desc strong { line-height: 1.1; }
        .sub-tree-body .t-desc span { font-size: 0.66rem; line-height: 1.1; }
        .dock { justify-content: space-around; }
        .tree-card.quitado { opacity: 0.78; }
        /* Indicadores visuais de pagamento nas visões por pessoa e por cartão */
        .gc-status-dot { display:inline-block; width:10px; height:10px; min-width:10px; border-radius:50%; vertical-align:middle; margin-right:7px; box-shadow:0 0 0 2px color-mix(in srgb, currentColor 16%, transparent); }
        .gc-status-dot.pago { background:var(--success); color:var(--success); }
        .gc-status-dot.parcial, .gc-status-dot.atencao { background:#f5b324; color:#f5b324; }
        .gc-status-dot.sem-pagamento { background:#ef4444; color:#ef4444; }
        .tree-person-info .gc-status-dot { flex:none; margin-right:0; }
        .gc-status-value { display:inline-flex; align-items:center; justify-content:flex-end; gap:0; flex:none; }
        .gc-status-dot.gc-status-after-value { flex:none; margin:0 0 0 9px; }
        /* Indicadores por pessoa: símbolo no lado direito do valor, sem aumentar altura/ espaçamento das linhas */
        .gc-status-symbol { display:inline-block; margin-left:8px; vertical-align:middle; font-size:0.9em; line-height:1; }
        .gc-status-symbol.pago { color:var(--success); font-weight:900; }
        .gc-status-symbol.parcial { color:#f5b324; }
        .gc-status-symbol.sem-pagamento { color:var(--danger); }
        @keyframes girar { to { transform: rotate(360deg); } }
        /* gráfico discreto de categorias */
        #grafico-categorias { margin: 8px 6px 0; }
        .gc-titulo { font-size: 0.58rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-light); opacity: 0.7; font-weight: 700; margin: 6px 0 3px; }
        .gc-linha { display: flex; align-items: center; gap: 8px; height: 14px; font-size: 0.62rem; color: var(--text-light); }
        .gc-nome { flex: 0 0 34%; max-width: 34%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .gc-trilho { flex: 1; height: 4px; border-radius: 3px; background: var(--border); overflow: hidden; }
        .gc-barra { display: block; height: 100%; border-radius: 3px; background: var(--primary); opacity: 0.7; }
        .gc-topo { display: flex; justify-content: space-between; align-items: center; margin: 6px 0 2px; }
        .gc-topo .gc-titulo { margin: 0; }
        .gc-escopo { background: transparent; border: none; color: var(--text-light); font-size: 0.62rem; font-weight: 700; padding: 0; max-width: 55%; text-align-last: right; }
        .gc-grupo.tem-sub > .gc-linha { cursor: pointer; }
        .gc-grupo.tem-sub > div:first-child .gc-nome::after { content: ' ▸'; opacity: 0.5; } .gc-grupo.tem-sub.aberto > div:first-child .gc-nome::after { content: ' ▾'; }
        .gc-subs { display: none; padding: 1px 0 3px 12px; } .gc-grupo.aberto .gc-subs { display: block; }
        .gc-subs .gc-linha { height: 12px; font-size: 0.58rem; } .gc-subs .gc-barra { opacity: 0.45; }
        .gc-chips { display: flex; align-items: center; gap: 4px; overflow-x: auto; white-space: nowrap; padding: 1px 0 2px; scrollbar-width: none; }
        .gc-chips::-webkit-scrollbar { display: none; }
        .gc-rot { flex: 0 0 auto; min-width: 46px; font-size: 0.56rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-light); opacity: 0.7; font-weight: 700; }
        .gc-chip { flex: 0 0 auto; font-size: 0.6rem; font-weight: 700; padding: 1px 7px; border-radius: 9px; border: 1px solid var(--border); background: transparent; color: var(--text-light); cursor: pointer; font-family: inherit; }
        .gc-chip.on { border-color: var(--primary); color: var(--text); background: color-mix(in srgb, var(--primary) 16%, transparent); }
        .gc-total { font-size: 0.62rem; font-weight: 700; color: var(--text-light); }
        .gc-val { flex: 0 0 68px; text-align: right; color: var(--text); opacity: 0.85; font-variant-numeric: tabular-nums; }
        .gc-nome { flex: 0 0 27%; max-width: 27%; } .gc-subs .gc-nome { flex: 0 0 27%; max-width: 27%; }
        .gc-pct { flex: 0 0 30px; text-align: right; font-variant-numeric: tabular-nums; }
        .fat-sub { font-size: 0.68rem; color: var(--text-light); font-weight: 600; line-height: 1.3; }
        .dash-tab-btn { padding-left: 4px; padding-right: 4px; }
        .cloud-status.sem-acesso { color: var(--primary); }
        .ext-grupo { display: flex; align-items: center; gap: 8px; padding: 6px 4px 4px; margin-top: 8px; border-bottom: 1px solid var(--border); font-size: 0.8rem; font-weight: 800; }
        .ext-grupo.quitado { opacity: 0.8; }
        .ext-grupo .ext-grupo-nome { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

        /* ===== Visão Unificada Por Cartão & Faturas (v1.2) ===== */
        .fat-resumo-box { padding: 4px 4px 10px; margin-bottom: 8px; border-bottom: 1px solid var(--border); }
        .fat-alerta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
        .fat-alerta-pill { background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 6px 8px; display: flex; flex-direction: column; gap: 2px; }
        .fat-alerta-pill span { font-size: 0.62rem; color: var(--text-light); font-weight: 700; text-transform: uppercase; letter-spacing: 0.03em; }
        .fat-alerta-pill strong { font-size: 0.85rem; color: var(--text); font-variant-numeric: tabular-nums; }
        .fat-alerta-pill.perigo { border-color: rgba(239, 68, 68, 0.45); background: rgba(239, 68, 68, 0.08); }
        .fat-alerta-pill.perigo span, .fat-alerta-pill.perigo strong { color: var(--danger); }
        .fat-fatura-bloco { border-top: 1px dashed var(--border); padding-top: 6px; margin-top: 6px; }
        .fat-fatura-bloco:first-child { border-top: none; padding-top: 2px; margin-top: 2px; }
        .fat-btn-status { font-size: 0.62rem; font-weight: 800; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--text-light); cursor: pointer; font-family: inherit; }
        .fat-btn-status.marcar { border-color: var(--success); color: var(--success); }
        .fat-badge-vencida { display: inline-block; font-size: 0.58rem; font-weight: 800; padding: 1px 5px; border-radius: 4px; background: rgba(239, 68, 68, 0.14); color: var(--danger); margin-left: 4px; vertical-align: middle; }

        /* ===== Gráfico Analítico Interativo (v1.2) ===== */
        #grafico-categorias { margin: 8px 0 0; }
        .gc-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 8px 10px; }
        .gc-mode-tabs { display: inline-flex; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 2px; gap: 2px; }
        .gc-mode-btn { border: none; background: transparent; color: var(--text-light); font-size: 0.58rem; font-weight: 800; padding: 3px 7px; border-radius: 6px; cursor: pointer; font-family: inherit; text-transform: uppercase; letter-spacing: 0.03em; }
        .gc-mode-btn.active { background: var(--primary); color: var(--bg); }
        [data-tone="claro"] .gc-mode-btn.active, [data-theme="nubank"] .gc-mode-btn.active, [data-theme="ocean"] .gc-mode-btn.active { color: #fff; }
        .gc-chip.meu { border-style: dashed; }
        .gc-chip.on.meu { border-style: solid; }
        .gc-reset-link { background: none; border: none; color: var(--primary); font-size: 0.58rem; font-weight: 800; cursor: pointer; padding: 0 4px; font-family: inherit; text-transform: uppercase; }
        .gc-drill { display: none; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 6px 8px; margin: 3px 0 6px; }
        .gc-grupo.aberto .gc-drill { display: block; animation: fadeIn 0.15s ease; }
        .gc-drill-sec { font-size: 0.56rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--primary); margin: 5px 0 2px; }
        .gc-drill-sec:first-child { margin-top: 0; }
        .gc-drill .gc-linha { height: 13px; font-size: 0.59rem; }
        .gc-drill .gc-barra { opacity: 0.55; }
        .gc-evo-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; align-items: end; height: 112px; padding: 14px 2px 2px; margin-top: 4px; }
        .gc-evo-col { display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; cursor: pointer; user-select: none; }
        .gc-evo-val { font-size: 0.53rem; font-weight: 800; color: var(--text-light); margin-bottom: 3px; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .gc-evo-bar-wrap { width: 100%; max-width: 32px; flex: 1; display: flex; align-items: flex-end; justify-content: center; }
        .gc-evo-bar { width: 100%; border-radius: 6px 6px 3px 3px; background: var(--primary); opacity: 0.48; transition: height 0.25s ease, opacity 0.2s; min-height: 4px; }
        .gc-evo-col.atual .gc-evo-bar { opacity: 0.95; }
        .gc-evo-col.futuro .gc-evo-bar { opacity: 0.35; border: 1px dashed var(--primary); background: color-mix(in srgb, var(--primary) 30%, transparent); }
        .gc-evo-col.sel .gc-evo-bar { opacity: 1; outline: 2px solid var(--text); outline-offset: 1px; }
        .gc-evo-col.sel .gc-evo-val, .gc-evo-col.atual .gc-evo-val { color: var(--text); }
        .gc-evo-mes { font-size: 0.58rem; font-weight: 800; color: var(--text-light); margin-top: 4px; text-transform: uppercase; }
        .gc-evo-col.atual .gc-evo-mes { color: var(--primary); }
        .gc-evo-tag { font-size: 0.48rem; font-weight: 700; color: var(--text-light); opacity: 0.8; text-transform: uppercase; }
        .gc-evo-detalhe { margin-top: 6px; padding: 6px 8px; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; font-size: 0.65rem; color: var(--text-light); display: flex; justify-content: space-between; align-items: center; gap: 6px; flex-wrap: wrap; }
    


    

        /* ===== GestCard 2.0.3 — refinamento visual adaptável aos 20 temas ===== */
        /* Não altera dimensões/ordem da navegação nem a estrutura dos dados. */
        .page-header { padding-bottom: 12px; }
        .page-header h2 { letter-spacing: -.035em; }
        .brand-mark { box-shadow: 0 3px 10px color-mix(in srgb, var(--primary) 24%, transparent); }
        .v-badge { border-radius: 999px; padding: 3px 7px; }

        .card {
            border-radius: 15px;
            border-color: color-mix(in srgb, var(--border) 82%, var(--primary));
            box-shadow: 0 5px 16px color-mix(in srgb, var(--text) 5%, transparent),
                        0 1px 2px color-mix(in srgb, var(--text) 4%, transparent);
        }
        .metric-grid { gap: 8px; }
        .metric {
            position: relative;
            min-width: 0;
            min-height: 54px;
            padding: 9px 7px 8px;
            border-radius: 13px;
            background: linear-gradient(155deg, color-mix(in srgb, var(--surface) 90%, var(--primary) 10%), var(--surface) 72%);
            box-shadow: 0 3px 9px color-mix(in srgb, var(--text) 5%, transparent);
            transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease;
        }
        .metric:active { transform: scale(.985); }
        .metric small { font-size: .59rem; letter-spacing: .045em; }
        .metric strong { font-size: clamp(.78rem, 3.3vw, .98rem); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
        .metric:first-child { border-top: 0; border-left: 3px solid var(--primary); }
        .metric:nth-child(2) { border-top: 0; border-left: 3px solid var(--success); }
        .metric:nth-child(3) { border-top: 0; border-left: 3px solid var(--danger); }

        .dash-tabs { border-radius: 11px; padding: 5px; gap: 5px; background: color-mix(in srgb, var(--bg) 76%, var(--surface)); }
        .dash-tab-btn { min-height: 34px; border-radius: 8px; transition: background .18s ease, color .18s ease, box-shadow .18s ease; }
        .dash-tab-btn.active { color: #fff; background: var(--primary); box-shadow: 0 3px 9px color-mix(in srgb, var(--primary) 28%, transparent); }
        [data-tone="claro"] .dash-tab-btn.active { color: #fff; }

        .tree-card { border-radius: 11px; border-color: color-mix(in srgb, var(--border) 84%, var(--primary)); }
        .tree-header { min-height: 34px; padding: 5px 9px; gap: 8px; }
        .tree-card.open > .tree-header { background: color-mix(in srgb, var(--primary) 8%, var(--surface)); }
        .tree-card.quitado .tree-header { background: color-mix(in srgb, var(--success) 6%, var(--surface)); }
        .sub-tree-card { border-radius: 9px; }
        .sub-tree-header { min-height: 29px; }
        .t-row { border-bottom-color: color-mix(in srgb, var(--border) 75%, transparent); border-radius: 5px; }
        .t-row:active, .check-item:active { background: color-mix(in srgb, var(--primary) 9%, var(--bg)); }
        .t-val, .gc-status-value { font-variant-numeric: tabular-nums; white-space: nowrap; }
        .gc-status-dot { width: 9px; height: 9px; min-width: 9px; box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 13%, transparent); }

        #tela-calendario .calendar-header { border-radius: 12px; box-shadow: inset 0 1px 0 color-mix(in srgb, var(--text) 4%, transparent); }
        .cal-day { border-radius: 9px; transition: border-color .16s ease, background .16s ease, transform .16s ease; }
        .cal-day.has-data { background: color-mix(in srgb, var(--primary) 8%, var(--surface)); }
        .cal-day.selected { background: color-mix(in srgb, var(--success) 13%, var(--surface)); border-width: 2px; }
        .cal-day:active { transform: scale(.96); }
        .cal-day-header { letter-spacing: .04em; }

        #tela-extrato > .card:first-child { border-top: 3px solid var(--primary); }
        #lista-transacoes-container .check-item {
            border-radius: 11px;
            padding: 9px 10px;
            margin-bottom: 6px;
            background: var(--surface);
            box-shadow: 0 2px 7px color-mix(in srgb, var(--text) 4%, transparent);
            transition: border-color .16s ease, background .16s ease, transform .16s ease;
        }
        #lista-transacoes-container .check-item.selected {
            border-color: var(--primary);
            background: color-mix(in srgb, var(--primary) 10%, var(--surface));
            box-shadow: 0 0 0 1px color-mix(in srgb, var(--primary) 18%, transparent);
        }
        #lista-transacoes-container .t-desc strong { line-height: 1.25; }
        #lista-transacoes-container .t-val { font-variant-numeric: tabular-nums; white-space: nowrap; }
        .ext-grupo { padding: 9px 6px 7px; border-bottom-color: color-mix(in srgb, var(--primary) 25%, var(--border)); }
        .ext-grupo .avatar { width: 27px; height: 27px; border-radius: 8px; font-size: .68rem; }

        #tela-config .section-label { margin-top: 16px; margin-bottom: 7px; font-size: .68rem; }
        #tela-config .acc-card { border-radius: 13px; overflow: hidden; }
        #tela-config .acc-head { min-height: 42px; padding: 10px 12px; gap: 10px; }
        #tela-config .acc-head:active { background: color-mix(in srgb, var(--primary) 8%, var(--surface)); }
        #tela-config .acc-title { letter-spacing: -.01em; }
        #tela-config .acc-card.open .acc-head { background: color-mix(in srgb, var(--primary) 7%, var(--surface)); }
        #tela-config .acc-body { padding: 11px 12px 13px; }
        #tela-config .card:not(.acc-card) { border-radius: 13px; }

        .form-input { border-radius: 11px; transition: border-color .18s ease, box-shadow .18s ease, background .18s ease; }
        .form-input:focus { box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 16%, transparent); }
        .btn, .btn-small, .btn-outline { transition: transform .15s ease, filter .15s ease, box-shadow .15s ease; }
        .btn:active, .btn-small:active, .btn-outline:active { transform: translateY(1px) scale(.99); }
        .section-label { letter-spacing: .1em; }
        @media (max-width: 360px) {
            .metric-grid { gap: 5px; }
            .metric { padding-left: 5px; padding-right: 5px; }
            .metric small { font-size: .53rem; }
            .metric strong { font-size: .76rem; }
            #lista-transacoes-container .t-val { font-size: .72rem; }
        }
        @media (prefers-reduced-motion: reduce) {
            .metric, .dash-tab-btn, .cal-day, #lista-transacoes-container .check-item,
            .form-input, .btn, .btn-small, .btn-outline { transition: none !important; }
        }
        /* Fim do refinamento 2.0.3 — dock/menu e sua posição permanecem intocados. */
        /* ===== GestCard 2.0.4 — compactação de cartões e linhas ===== */
        /* Mantém a navegação no mesmo lugar; reduz alturas sem prejudicar leitura. */
        .card { padding: 7px 9px; margin-bottom: 6px; }
        .metric-grid { gap: 5px; margin-bottom: 7px; }
        .metric {
            min-height: 44px;
            padding: 5px 4px;
            border-radius: 11px;
        }
        .metric small { font-size: .57rem; margin-bottom: 1px; }
        .metric strong {
            font-size: clamp(.9rem, 3.9vw, 1.08rem);
            line-height: 1.12;
            letter-spacing: -.025em;
            font-variant-numeric: tabular-nums;
        }
        .t-row { padding: 3px 4px; }
        .t-desc strong { line-height: 1.15; margin-bottom: 0; }
        .t-desc span { line-height: 1.12; margin-top: 0; }
        .tree-header { min-height: 31px; padding: 3px 8px; }
        .sub-tree-header { min-height: 27px; padding: 2px 7px; }
        .sub-tree-body .t-row { padding-top: 2px; padding-bottom: 2px; }
        #lista-transacoes-container .check-item {
            padding: 6px 8px;
            margin-bottom: 4px;
            border-radius: 9px;
        }
        #lista-transacoes-container .t-desc strong { line-height: 1.15; }
        #lista-transacoes-container .t-val { font-size: .84rem; }
        .ext-grupo { padding: 6px 5px 5px; }
        #tela-config .section-label { margin-top: 12px; margin-bottom: 5px; }
        #tela-config .acc-head { min-height: 38px; padding: 8px 10px; }
        #tela-config .acc-body { padding: 8px 10px 10px; }
        @media (max-width: 360px) {
            .metric { min-height: 42px; padding-left: 3px; padding-right: 3px; }
            .metric small { font-size: .52rem; }
            .metric strong { font-size: .88rem; }
            #lista-transacoes-container .t-val { font-size: .8rem; }
        }
        /* Fim dos ajustes compactos 2.0.4. */



        /* ===== GestCard 2.0.5 — linhas mais compactas, números destacados e marca bicolor ===== */
        /* As cores usam variáveis do tema ativo; nenhum tema ou estrutura de dados é alterado. */
        .brand-name { gap: 0 !important; }
        .brand-gest { color: var(--text-light); }
        .brand-card { color: var(--primary); }
        .header-profile {
            margin-left: 34px;
            margin-bottom: 6px;
            font-size: .65rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: .035em;
        }
        /* Inversão visual em relação à marca: PERFIL usa a cor de destaque e o usuário a cor neutra. */
        .header-profile-label { color: var(--primary); }
        .header-profile-name { color: var(--text-light); }

        /* Linhas mais enxutas para exibir mais lançamentos sem alongar as telas. */
        .t-row { padding: 1px 3px !important; min-height: 0; }
        .t-desc strong { line-height: 1.08 !important; }
        .t-desc span { line-height: 1.05 !important; }
        #lista-transacoes-container .check-item {
            padding: 4px 6px !important;
            margin-bottom: 2px !important;
            gap: 7px;
        }
        #lista-transacoes-container .t-desc strong { line-height: 1.08 !important; }
        .ext-grupo { padding: 4px 4px 3px !important; }
        .tree-header { min-height: 28px !important; padding: 2px 7px !important; }
        .sub-tree-header { min-height: 24px !important; padding: 1px 6px !important; }
        .sub-tree-body .t-row { padding-top: 1px !important; padding-bottom: 1px !important; }

        /* Valores dos cartões com maior destaque, mantendo adaptação a telas estreitas. */
        .metric { min-height: 42px; padding: 4px 4px 5px; }
        .metric strong {
            font-size: clamp(1.02rem, 4.4vw, 1.22rem) !important;
            line-height: 1.08;
            letter-spacing: -.035em;
        }
        @media (max-width: 360px) {
            .metric strong { font-size: .96rem !important; }
            #lista-transacoes-container .check-item { padding: 3px 5px !important; }
            .header-profile { font-size: .61rem; }
        }
        /* Fim dos ajustes 2.0.5. */

    
        /* ===== GestCard 2.0.6 — tipografia legivel e compactacao equilibrada ===== */
        :root { --gc-font: "Roboto", "Segoe UI", Arial, sans-serif; }
        html, body, button, input, select, textarea {
            font-family: var(--gc-font);
            font-synthesis: none;
            text-rendering: optimizeLegibility;
        }
        body { line-height: 1.24; }
        .brand-name {
            text-transform: none !important;
            letter-spacing: -.035em !important;
            font-size: 1.02rem !important;
            font-weight: 800 !important;
            line-height: 1 !important;
        }
        .brand-gest, .brand-card { text-transform: none !important; }
        .header-profile {
            text-transform: none !important;
            letter-spacing: 0 !important;
            font-size: .7rem !important;
            line-height: 1.15;
            margin-bottom: 4px !important;
        }
        .header-profile-label { font-weight: 800; }
        .header-profile-name { font-weight: 600; }

        /* Compactacao geral: menos rolagem sem esmagar textos e controles. */
        .app-container { padding-bottom: 82px; }
        .page-header { padding-bottom: 7px; }
        .section-label { margin-top: 9px; margin-bottom: 4px; }
        .card { padding: 6px 8px; margin-bottom: 5px; }
        .metric-grid { gap: 5px; margin-bottom: 6px; }
        .metric { min-height: 44px; padding: 4px 3px; }
        .metric strong {
            font-size: clamp(1.08rem, 4.8vw, 1.3rem) !important;
            line-height: 1.08;
            font-weight: 850;
            font-variant-numeric: tabular-nums;
        }
        .t-row { padding: 3px 4px !important; }
        .t-desc strong { line-height: 1.16 !important; }
        .t-desc span { line-height: 1.12 !important; }
        .tree-header { min-height: 29px !important; padding: 3px 7px !important; }
        .sub-tree-header { min-height: 26px !important; padding: 2px 6px !important; }
        #lista-transacoes-container .check-item {
            padding: 5px 7px !important;
            margin-bottom: 3px !important;
            gap: 7px;
        }
        #lista-transacoes-container .t-desc strong { line-height: 1.14 !important; }
        .ext-grupo { padding: 5px 5px 4px !important; }
        .form-group { margin-bottom: 8px; }
        .form-input { padding: 9px 10px; min-height: 38px; }
        .btn { padding: 9px 11px; min-height: 38px; }
        .btn-small { padding: 5px 8px; }
        .helper { margin-bottom: 7px; line-height: 1.25; }
        .dash-tabs { margin-bottom: 7px; }
        .calendar-header { margin-bottom: 7px; padding: 6px; }
        .dia-detalhe { padding: 8px; margin-top: 7px; }

        /* Ajustes: reduzir especialmente o comprimento das seções expansíveis. */
        #tela-config .section-label { margin-top: 8px !important; margin-bottom: 3px !important; }
        #tela-config .acc-card { border-radius: 10px; }
        #tela-config .acc-head {
            min-height: 33px !important;
            padding: 6px 9px !important;
            gap: 7px !important;
            font-size: .84rem;
        }
        #tela-config .acc-head .material-icons-outlined { font-size: 1.15rem; }
        #tela-config .acc-body { padding: 6px 9px 8px !important; }
        #tela-config .acc-body .card { padding: 6px 7px; margin-bottom: 4px; }
        #tela-config .acc-body .helper { margin-bottom: 5px; }
        #tela-config .acc-body .form-group { margin-bottom: 6px; }
        #tela-config .acc-body .form-input { min-height: 34px; padding: 7px 8px; }
        #tela-config .acc-body .btn { min-height: 34px; padding: 7px 9px; }
        #tela-config .aj-linha { padding: 5px 0 !important; gap: 7px; line-height: 1.18; }
        #tela-config .aj-linha input[type=checkbox] { width: 18px; height: 18px; }
        #tela-config .section-label + .card { margin-top: 0; }

        @media (max-width: 360px) {
            .brand-name { font-size: .96rem !important; }
            .metric strong { font-size: 1.02rem !important; }
            #lista-transacoes-container .check-item { padding: 4px 6px !important; }
            #tela-config .acc-head { min-height: 31px !important; padding: 5px 8px !important; }
        }
        /* Fim do refinamento 2.0.6. */



        /* ===== GestCard 2.0.7 — compactacao efetiva das linhas ===== */
        /* Seletores por tela + !important evitam que regras antigas da cascata desfaçam o ajuste. */
        #tela-dashboard .t-row,
        #tela-extrato .t-row,
        #tela-calendario .t-row,
        #tela-dashboard .sub-tree-body .t-row,
        #tela-extrato .sub-tree-body .t-row {
            padding: 1px 3px !important;
            min-height: 0 !important;
            margin-top: 0 !important;
            margin-bottom: 0 !important;
            line-height: 1.08 !important;
        }
        #tela-dashboard .t-desc,
        #tela-extrato .t-desc,
        #tela-calendario .t-desc { line-height: 1.08 !important; }
        #tela-dashboard .t-desc strong,
        #tela-extrato .t-desc strong,
        #tela-calendario .t-desc strong {
            line-height: 1.08 !important;
            margin: 0 !important;
        }
        #tela-dashboard .t-desc span,
        #tela-extrato .t-desc span,
        #tela-calendario .t-desc span {
            line-height: 1.05 !important;
            margin-top: 0 !important;
        }
        #tela-dashboard .tree-header,
        #tela-extrato .tree-header {
            min-height: 26px !important;
            padding: 1px 7px !important;
        }
        #tela-dashboard .sub-tree-header,
        #tela-extrato .sub-tree-header {
            min-height: 22px !important;
            padding: 1px 6px !important;
        }
        #tela-dashboard .tree-body,
        #tela-extrato .tree-body { padding-top: 0 !important; padding-bottom: 3px !important; }
        #tela-dashboard .sub-tree-body,
        #tela-extrato .sub-tree-body { padding-top: 0 !important; padding-bottom: 1px !important; }
        #lista-transacoes-container .check-item {
            min-height: 0 !important;
            padding: 3px 5px !important;
            margin-bottom: 1px !important;
            gap: 6px !important;
            line-height: 1.08 !important;
        }
        #lista-transacoes-container .check-item .t-desc strong { line-height: 1.08 !important; }
        #lista-transacoes-container .check-item .t-desc span { line-height: 1.05 !important; }
        #tela-extrato .ext-grupo { padding: 3px 4px 2px !important; }
        #tela-calendario .cal-lista-dia { margin-top: 3px !important; margin-bottom: 0 !important; }

        /* Ajustes: diminuir a altura acumulada dos 27 grupos sem reduzir a area util dos botoes. */
        #tela-config .acc-card { margin-bottom: 3px !important; }
        #tela-config .acc-head {
            min-height: 29px !important;
            padding: 4px 8px !important;
            gap: 6px !important;
            line-height: 1.12 !important;
        }
        #tela-config .acc-head .material-icons-outlined { font-size: 1.05rem !important; }
        #tela-config .acc-body { padding: 4px 7px 6px !important; }
        #tela-config .acc-body .card { padding: 4px 6px !important; margin-bottom: 3px !important; }
        #tela-config .acc-body .helper { margin: 0 0 4px !important; line-height: 1.16 !important; }
        #tela-config .acc-body .form-group { margin-bottom: 5px !important; }
        #tela-config .acc-body .form-input { min-height: 32px !important; padding: 6px 8px !important; }
        #tela-config .aj-linha { padding: 3px 0 !important; gap: 6px !important; line-height: 1.12 !important; }
        #tela-config .aj-linha input[type=checkbox] { width: 17px !important; height: 17px !important; }
        #tela-config .acc-body .btn { min-height: 34px !important; padding: 6px 8px !important; }
        #tela-config .acc-body .btn-small { min-height: 27px !important; padding: 4px 7px !important; }

        /* Espacamentos gerais; preserva tamanho de valores e controles principais. */
        .section-label { margin-top: 7px !important; margin-bottom: 3px !important; }
        .helper { margin-bottom: 5px !important; }
        .form-group { margin-bottom: 6px !important; }
        .card { margin-bottom: 4px !important; }
        .metric strong { line-height: 1.08 !important; }
        @media (max-width: 360px) {
            #lista-transacoes-container .check-item { padding: 3px 4px !important; }
            #tela-config .acc-head { min-height: 28px !important; padding: 4px 7px !important; }
        }
        /* Fim dos ajustes visuais 2.0.7. */

    
        #gc209-analise-content .gc209bar{height:8px;border-radius:6px;background:var(--border);overflow:hidden;margin:4px 0 10px} #gc209-analise-content .gc209bar i{display:block;height:100%;background:var(--primary);border-radius:6px} .gc209insight{padding:8px 9px;margin:6px 0;background:var(--bg);border:1px solid var(--border);border-radius:9px;font-size:.78rem;color:var(--text)}


        #gc209-analise-content .gc209bar{height:8px;border-radius:6px;background:var(--border);overflow:hidden;margin:4px 0 10px} #gc209-analise-content .gc209bar i{display:block;height:100%;background:var(--primary);border-radius:6px} .gc209insight{padding:8px 9px;margin:6px 0;background:var(--bg);border:1px solid var(--border);border-radius:9px;font-size:.78rem;color:var(--text)}

.gc211-group-label{margin:14px 2px 7px;padding:7px 9px;border-left:3px solid var(--primary);background:var(--surface);border-radius:5px;font-size:.68rem;letter-spacing:.08em;font-weight:800;color:var(--text-light)}

        /* Ajuste solicitado: marca principal com mais destaque que os títulos das páginas. */
        .page-header .brand-name {
            font-size: 1.5rem !important;
            letter-spacing: -.045em !important;
            line-height: 1.05 !important;
            text-transform: none !important;
        }
        .page-header .brand-gest,
        .page-header .brand-card { text-transform: none !important; }
        @media (max-width: 360px) {
            .page-header .brand-name { font-size: 1.32rem !important; }
        }
        /* Fim do ajuste de destaque da marca. */

        /* GESTCARD 2.1.2 — camada de modernização visual; sem alterar lógica ou dados */
        :root {
            --gc-radius: 15px;
            --gc-shadow: 0 8px 24px rgba(0,0,0,.10);
            --gc-focus: color-mix(in srgb, var(--primary) 22%, transparent);
        }
        .page-header {
            padding: 7px 52px 13px 2px;
            margin: 0 0 8px;
            border-bottom: 1px solid var(--border);
        }
        .page-header .brand-mark {
            width: 32px; height: 32px; border-radius: 10px;
            box-shadow: 0 4px 12px color-mix(in srgb, var(--primary) 25%, transparent);
            font-size: .88rem;
        }
        .page-header .brand-name {
            font-size: 1.52rem !important;
            letter-spacing: -.055em !important;
            font-weight: 900 !important;
            color: var(--text) !important;
        }
        .page-header .brand-gest { color: var(--text) !important; }
        .page-header .brand-card { color: var(--primary) !important; }
        .page-header .header-profile { margin-top: 5px; font-size: .72rem; }
        .page-header h2 {
            margin-top: 9px;
            font-size: 1.28rem;
            font-weight: 850;
            letter-spacing: -.035em;
        }
        .page-header p { font-size: .78rem; line-height: 1.35; }
        .card {
            border-radius: var(--gc-radius);
            border-color: color-mix(in srgb, var(--border) 82%, var(--primary));
            box-shadow: var(--gc-shadow);
            padding: 11px;
        }
        .metric-grid { gap: 8px; }
        .metric {
            min-height: 57px;
            border-radius: 13px;
            padding: 9px 7px;
            background: linear-gradient(145deg, var(--surface), color-mix(in srgb, var(--surface) 88%, var(--primary)));
            box-shadow: 0 4px 12px rgba(0,0,0,.07);
        }
        .metric small { font-size: .62rem; letter-spacing: .045em; }
        .metric strong { font-size: clamp(.88rem, 3.6vw, 1.08rem); font-weight: 900; letter-spacing: -.025em; }
        .dash-tabs {
            gap: 5px; padding: 4px; border-radius: 12px;
            background: color-mix(in srgb, var(--bg) 72%, var(--surface));
        }
        .dash-tab-btn {
            min-height: 36px; border-radius: 9px; font-size: .73rem;
            letter-spacing: .015em; transition: background .18s ease, color .18s ease, transform .18s ease;
        }
        .dash-tab-btn.active { box-shadow: 0 3px 10px color-mix(in srgb, var(--primary) 28%, transparent); }
        .form-input, select.form-input, input.form-input {
            border-width: 1px;
            border-radius: 11px;
            min-height: 42px;
            background: color-mix(in srgb, var(--bg) 82%, var(--surface));
            transition: border-color .18s ease, box-shadow .18s ease, background .18s ease;
        }
        .form-input:focus, select:focus, input:focus, textarea:focus {
            border-color: var(--primary) !important;
            box-shadow: 0 0 0 3px var(--gc-focus);
        }
        .btn, .btn-primary, .btn-outline, .btn-small {
            border-radius: 10px;
            font-weight: 800;
            letter-spacing: .01em;
            transition: transform .16s ease, box-shadow .16s ease, filter .16s ease;
        }
        .btn-primary {
            box-shadow: 0 5px 14px color-mix(in srgb, var(--primary) 22%, transparent);
        }
        .section-label {
            display: flex; align-items: center; gap: 8px;
            font-size: .68rem; letter-spacing: .09em;
            margin: 15px 2px 7px;
        }
        .acc-card { overflow: hidden; border-radius: 13px !important; }
        .acc-head {
            min-height: 43px; padding: 8px 11px;
            background: linear-gradient(90deg, color-mix(in srgb, var(--surface) 92%, var(--primary)), var(--surface));
        }
        .acc-body { padding: 10px 11px 12px; }
        .calendar-header { border-radius: 13px; padding: 10px; }
        .calendar-grid { gap: 5px; }
        .cal-day {
            min-height: 45px; border-radius: 9px; padding: 4px;
            transition: border-color .15s ease, transform .15s ease, background .15s ease;
        }
        .cal-day.has-data { border-color: color-mix(in srgb, var(--primary) 55%, var(--border)); }
        .cal-day.selected { box-shadow: 0 0 0 2px var(--primary); }
        .check-item {
            min-height: 48px;
            border-radius: 11px;
            padding: 7px 9px;
            background: color-mix(in srgb, var(--surface) 76%, var(--bg));
            transition: border-color .16s ease, background .16s ease;
        }
        .check-item.selected {
            background: color-mix(in srgb, var(--primary) 10%, var(--surface));
            border-color: var(--primary);
        }
        .t-desc strong { font-size: .84rem; font-weight: 800; }
        .t-desc span { line-height: 1.3; }
        .t-val { font-size: .86rem; font-weight: 900; white-space: nowrap; }
        .ext-grupo {
            border-radius: 12px;
            padding: 8px 9px;
            margin: 10px 0 5px;
            background: color-mix(in srgb, var(--surface) 82%, var(--primary));
            border: 1px solid var(--border);
        }
        #extrato-barra-sel {
            border-radius: 12px !important;
            padding: 9px 10px !important;
            background: var(--surface);
            box-shadow: var(--gc-shadow);
        }
        .dock {
            border-radius: 20px !important;
            box-shadow: 0 8px 28px rgba(0,0,0,.22);
            backdrop-filter: blur(18px);
        }
        .dock-item { transition: transform .16s ease, color .16s ease; }
        .dock-main {
            box-shadow: 0 5px 16px color-mix(in srgb, var(--primary) 34%, transparent);
        }
        .theme-btn, .ajuste-btn {
            border-radius: 11px;
            box-shadow: 0 3px 10px rgba(0,0,0,.10);
        }
        #tela-config .section-label { margin-top: 16px; }
        #tela-config .acc-card { margin-bottom: 8px; }
        #tela-config .acc-head { min-height: 40px; }
        #tela-dashboard #lista-arvore-saldos,
        #tela-calendario #cal-dia-detalhe,
        #tela-extrato #lista-transacoes-container { overflow: visible; }
        #gc209-analise-card, #gc209-analise-card .acc-body,
        #gc209-analise-content { border-radius: 13px; }
        #gc209-analise-content .gc209bar { height: 10px; border-radius: 99px; }
        button:focus-visible, [role="button"]:focus-visible {
            outline: 2px solid var(--primary); outline-offset: 2px;
        }
        @media (hover:hover) {
            .card:hover { border-color: color-mix(in srgb, var(--primary) 35%, var(--border)); }
            .btn:hover, .btn-primary:hover, .btn-outline:hover, .btn-small:hover { transform: translateY(-1px); filter: brightness(1.04); }
            .cal-day.has-data:hover, .check-item:hover { border-color: var(--primary); }
        }
        @media (max-width: 420px) {
            .page-header { padding-bottom: 10px; }
            .page-header .brand-name { font-size: 1.38rem !important; }
            .metric-grid { gap: 5px; }
            .metric { min-height: 52px; padding: 7px 4px; }
            .metric strong { font-size: .88rem; }
            .check-item { gap: 7px; }
            #tela-config .acc-head { padding: 7px 9px; }
        }
        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; }
        }
        /* Fim da camada visual 2.1.2. */


        /* GESTCARD 2.1.4 — sistema visual renovado, sem alterar dados ou navegação */
        :root { --gc-radius:18px; --gc-shadow:0 12px 30px rgba(0,0,0,.09); --gc-soft:color-mix(in srgb,var(--primary) 7%,var(--surface)); }
        body { letter-spacing:-.012em; }
        .app-container { max-width:780px; padding:10px 12px calc(104px + env(safe-area-inset-bottom)); }
        .page-header { padding:7px 92px 15px 2px; margin-bottom:4px; }
        .brand-line { gap:9px; margin-bottom:5px !important; }
        .brand-mark { width:34px !important;height:34px !important;border-radius:11px !important;font-size:.92rem !important;box-shadow:0 5px 15px color-mix(in srgb,var(--primary) 28%,transparent); }
        .brand-name { font-size:1.08rem !important;letter-spacing:-.045em !important;text-transform:none !important;gap:0 !important;font-weight:900 !important; }
        .brand-gest { color:var(--text) !important; }.brand-card { color:var(--primary) !important; }
        .v-badge { margin-left:7px;font-size:.58rem !important;border-radius:99px !important;padding:3px 7px !important; }
        .header-profile { margin:3px 0 8px !important;font-size:.7rem !important; }
        .header-profile-label { color:var(--primary) !important;font-weight:800; }
        .header-profile-name { color:var(--text) !important;font-weight:800; }
        .page-header h2 { font-size:1.55rem !important;font-weight:850 !important;letter-spacing:-.055em !important;margin:3px 0 3px !important; }
        .page-header p { font-size:.78rem !important; }
        .theme-btn,.ajuste-btn { width:36px !important;height:36px !important;top:9px !important;border-radius:12px !important;background:var(--surface) !important;box-shadow:0 5px 16px rgba(0,0,0,.12) !important; }
        .ajuste-btn { right:53px !important; }
        .form-input { border-radius:12px !important;border:1px solid var(--border) !important;min-height:42px; }
        .card { border-radius:var(--gc-radius) !important;padding:13px !important;margin-bottom:11px !important;box-shadow:var(--gc-shadow) !important; }
        .metric-grid { gap:8px !important;margin-bottom:11px !important; }
        .metric { min-height:70px !important;padding:10px 7px !important;border:1px solid var(--border) !important;border-top:3px solid var(--primary) !important;border-radius:15px !important;background:linear-gradient(145deg,var(--surface),var(--gc-soft)) !important;box-shadow:0 5px 15px rgba(0,0,0,.045); }
        .metric:nth-child(2) { border-top-color:var(--success) !important; }.metric:nth-child(3) { border-top-color:var(--danger) !important; }
        .metric small { font-size:.59rem !important;letter-spacing:.07em !important; }
        .metric strong { font-size:1.02rem !important;font-weight:900 !important;letter-spacing:-.035em; }
        .dash-tabs { gap:6px !important;padding:4px !important;border-radius:13px !important;background:var(--bg) !important;margin-bottom:10px !important; }
        .dash-tab-btn { min-height:39px !important;border-radius:10px !important;font-size:.7rem !important;letter-spacing:.02em; }
        .dash-tab-btn.active { background:var(--surface) !important;box-shadow:0 3px 10px rgba(0,0,0,.10) !important;color:var(--primary) !important; }
        .tree-card { border:1px solid var(--border) !important;border-radius:15px !important;margin:8px 0 !important;overflow:hidden;background:var(--surface);box-shadow:0 4px 13px rgba(0,0,0,.045); }
        .tree-header { min-height:54px !important;padding:11px 12px !important;gap:8px !important; }
        .tree-person-info { font-size:.88rem !important;font-weight:800 !important; }
        .gc-status-value { display:flex;align-items:center;gap:7px;font-size:1.02rem !important;font-weight:900 !important;white-space:nowrap; }
        .gc-status-symbol { display:inline-flex;align-items:center;justify-content:center;width:21px;height:21px;border-radius:50%;font-size:.75rem;font-weight:900;flex:none; }
        .gc-status-symbol.pago { color:#fff !important;background:#16a34a; }.gc-status-symbol.parcial { color:#302000 !important;background:#facc15; }.gc-status-symbol.sem-pagamento { color:#fff !important;background:#ef4444; }
        .sub-tree-card { border-radius:12px !important;margin:7px !important;overflow:hidden; }
        .sub-tree-header { min-height:39px !important;padding:8px 10px !important;font-size:.76rem !important; }
        .t-row { min-height:46px !important;padding:7px 9px !important;gap:8px !important;border-top:1px solid var(--border) !important; }
        .t-desc strong { font-size:.76rem !important;line-height:1.22 !important; }.t-desc span { font-size:.65rem !important;line-height:1.2 !important; }
        .t-val { font-size:.84rem !important;font-weight:850 !important;white-space:nowrap; }
        .fat-resumo-box { border-radius:14px !important;padding:12px !important;background:var(--gc-soft) !important; }
        .calendar-grid { gap:4px !important; }.cal-day { min-height:43px !important;border-radius:10px !important; }
        .calendar-header { min-height:45px !important; }
        #tela-extrato .card:first-child { padding:11px !important; }
        #extrato-barra-sel { border-radius:15px !important;padding:11px !important;background:var(--gc-soft) !important; }
        #lista-transacoes-container .card { padding:10px !important; }
        #tela-config .section-label { margin:15px 2px 7px !important;font-size:.66rem !important;letter-spacing:.09em !important; }
        #tela-config .acc-card { border-radius:15px !important;margin-bottom:7px !important; }
        #tela-config .acc-head { min-height:48px !important;padding:11px 12px !important;gap:9px !important; }
        #tela-config .acc-title { font-size:.79rem !important;font-weight:800 !important; }
        #tela-config .acc-body { padding:11px 12px 13px !important; }
        #tela-config .acc-body .form-input { min-height:38px !important; }
        .dock { border-radius:22px !important;padding:7px 9px !important;box-shadow:0 12px 32px rgba(0,0,0,.22) !important;backdrop-filter:blur(20px); }
        .dock-item { min-width:48px !important; }.dock-main { width:54px !important;height:54px !important;border-radius:18px !important; }
        .btn,.btn-primary,.btn-outline,.btn-success,.btn-danger { border-radius:12px !important;font-weight:800 !important; }
        .gc214-kpis { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0 13px; }
        .gc214-kpi { min-width:0;padding:12px;border:1px solid var(--border);border-radius:15px;background:linear-gradient(145deg,var(--surface),var(--gc-soft));display:flex;flex-direction:column;gap:4px; }
        .gc214-kpi span { color:var(--text-light);font-size:.59rem;font-weight:850;letter-spacing:.07em; }
        .gc214-kpi strong { color:var(--text);font-size:1.04rem;font-weight:900;letter-spacing:-.04em;overflow-wrap:anywhere; }
        .gc214-kpi small { color:var(--text-light);font-size:.66rem; }.gc214-kpi .is-up { color:var(--danger); }.gc214-kpi .is-down { color:var(--success); }
        .gc214-panel,.gc214-insights { padding:13px;margin:10px 0;border:1px solid var(--border);border-radius:16px;background:var(--surface); }
        .gc214-panel-title { display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px; }
        .gc214-panel-title h4 { margin:2px 0 0;font-size:.96rem;font-weight:850;letter-spacing:-.025em; }
        .gc214-eyebrow { color:var(--primary);font-size:.58rem;font-weight:900;letter-spacing:.1em; }
        .gc214-chip { padding:5px 8px;border-radius:99px;background:var(--gc-soft);color:var(--primary);font-size:.62rem;font-weight:850;white-space:nowrap; }
        .gc214-chart-wrap { width:100%;overflow:hidden; }.gc214-linechart { display:block;width:100%;height:auto;overflow:visible; }
        .gc214-chart-foot { display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;color:var(--text-light);font-size:.65rem;margin-top:5px; }.gc214-chart-foot b { color:var(--text); }
        .gc214-category { margin:12px 0; }.gc214-category-head { display:flex;justify-content:space-between;gap:8px;font-size:.74rem;align-items:center; }.gc214-category-head span { min-width:0;overflow-wrap:anywhere; }.gc214-category-head strong { white-space:nowrap;font-size:.72rem; }.gc214-category-head small { color:var(--text-light);font-weight:650; }
        .gc214-track { height:9px;background:var(--bg);border-radius:99px;overflow:hidden;margin-top:6px; }.gc214-track i { display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--primary),color-mix(in srgb,var(--primary) 48%,var(--success))); }
        .gc214-insight { display:flex;align-items:flex-start;gap:9px;padding:9px 0;border-top:1px solid var(--border); }.gc214-insight:first-of-type { border-top:0; }.gc214-insight>span { flex:none;width:22px;height:22px;border-radius:8px;display:grid;place-items:center;background:var(--gc-soft);color:var(--primary);font-size:.68rem;font-weight:900; }.gc214-insight p { margin:1px 0 0;font-size:.75rem;line-height:1.45;color:var(--text); }
        .gc214-footnote { margin:10px 3px 2px;color:var(--text-light);font-size:.64rem;line-height:1.4; }.gc214-empty { padding:24px 12px;text-align:center;display:grid;justify-items:center;gap:7px;color:var(--text-light); }.gc214-empty .material-icons-outlined { color:var(--primary);font-size:2rem; }.gc214-empty strong { color:var(--text);font-size:.88rem; }.gc214-empty span:last-child { max-width:290px;font-size:.72rem;line-height:1.4; }
        @media(max-width:420px){.app-container{padding-left:9px;padding-right:9px}.page-header h2{font-size:1.42rem!important}.metric{min-height:64px!important}.metric strong{font-size:.91rem!important}.tree-header{padding:9px!important}.gc-status-value{font-size:.9rem!important}.gc214-kpi{padding:10px}.gc214-kpi strong{font-size:.94rem}}
        @media(prefers-reduced-motion:no-preference){.card,.tree-card,.gc214-panel{transition:box-shadow .18s ease,border-color .18s ease,transform .18s ease}.tree-card:active{transform:scale(.997)}}
        /* Fim GestCard 2.1.4 */


        /* GESTCARD 2.1.5 — redesign de interface, sem alterar o modelo de dados */
        :root { --gc215-radius:22px; --gc215-soft:color-mix(in srgb,var(--primary) 9%,var(--surface)); --gc215-shadow:0 16px 42px rgba(0,0,0,.13); }
        body { letter-spacing:-.012em; background:radial-gradient(ellipse at 50% -15%,color-mix(in srgb,var(--primary) 12%,transparent),transparent 46%),var(--bg); }
        .app-container { max-width:820px; padding:12px 13px calc(112px + env(safe-area-inset-bottom)); }
        .page-header { padding:7px 88px 17px 2px; margin-bottom:5px; }
        .page-header .brand-line { gap:10px; margin-bottom:8px!important; }
        .page-header .brand-mark { width:35px;height:35px;border-radius:12px;font-size:.92rem;box-shadow:0 7px 18px color-mix(in srgb,var(--primary) 26%,transparent); }
        .page-header .brand-name { font-size:1.62rem!important;letter-spacing:-.065em!important;font-weight:950; }
        .page-header .brand-gest { color:var(--text); }
        .page-header .brand-card { color:var(--primary); }
        .page-header .v-badge { font-size:.53rem;letter-spacing:0;border-radius:99px;padding:3px 7px; }
        .header-profile { font-size:.68rem!important; margin:0 0 11px 45px; letter-spacing:0!important; }
        .header-profile-label { color:var(--primary)!important;font-weight:850; }
        .header-profile-name { color:var(--text)!important;font-weight:850; }
        .page-header h2 { font-size:1.72rem!important;font-weight:900!important;letter-spacing:-.055em!important;line-height:1.08;margin:0 0 4px!important; }
        .page-header p { font-size:.78rem!important;line-height:1.4; }
        .theme-btn,.ajuste-btn { top:12px;width:39px;height:39px;border-radius:13px;background:var(--surface);box-shadow:0 5px 18px rgba(0,0,0,.12); }
        .ajuste-btn { right:58px; }
        .theme-btn { right:11px; }
        .form-group:has(#dash-filtro-global) { margin:4px 0 12px; }
        #dash-filtro-global { min-height:44px;border-radius:14px!important;background:var(--surface)!important;border:1px solid color-mix(in srgb,var(--primary) 28%,var(--border))!important;font-weight:800!important; }
        .metric-grid { gap:9px;margin:0 0 13px; }
        #tela-dashboard > .metric-grid .metric { min-height:88px!important;padding:13px 10px!important;border-radius:18px!important;text-align:left!important;align-items:flex-start;justify-content:space-between;position:relative;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.07); }
        #tela-dashboard > .metric-grid .metric:after { content:"";position:absolute;width:65px;height:65px;border-radius:50%;right:-22px;top:-25px;background:color-mix(in srgb,var(--primary) 10%,transparent); }
        #tela-dashboard > .metric-grid .metric:first-child { border:1px solid color-mix(in srgb,var(--primary) 30%,var(--border));border-top:3px solid var(--primary); }
        #tela-dashboard > .metric-grid .metric:nth-child(2) { border:1px solid color-mix(in srgb,var(--success) 30%,var(--border));border-top:3px solid var(--success); }
        #tela-dashboard > .metric-grid .metric:nth-child(3) { border:1px solid color-mix(in srgb,var(--danger) 30%,var(--border));border-top:3px solid var(--danger); }
        #tela-dashboard > .metric-grid .metric small { font-size:.62rem!important;letter-spacing:.075em; }
        #tela-dashboard > .metric-grid .metric strong { font-size:clamp(.95rem,3.8vw,1.22rem)!important;font-weight:950;letter-spacing:-.045em;z-index:1; }
        .card { border-radius:var(--gc215-radius)!important;padding:14px!important;margin-bottom:13px!important;border:1px solid color-mix(in srgb,var(--border) 78%,transparent)!important;box-shadow:var(--gc215-shadow)!important; }
        #tela-dashboard > .card { padding:9px!important; }
        .dash-tabs { padding:4px;background:var(--bg);border-radius:14px;gap:4px;margin-bottom:9px; }
        .dash-tab-btn { border-radius:11px!important;min-height:39px;font-size:.68rem!important;font-weight:900!important;letter-spacing:.025em; }
        .dash-tab-btn.active { box-shadow:0 4px 12px color-mix(in srgb,var(--primary) 20%,transparent); }
        .tree-card { border:1px solid var(--border)!important;border-radius:17px!important;margin:8px 0!important;overflow:hidden;background:linear-gradient(145deg,var(--surface),color-mix(in srgb,var(--surface) 92%,var(--primary)))!important;box-shadow:0 5px 16px rgba(0,0,0,.06); }
        .tree-header { min-height:58px!important;padding:13px 14px!important;gap:10px; }
        .tree-person-info { font-size:.91rem!important;font-weight:850;letter-spacing:-.02em; }
        .gc-status-value { font-size:1rem!important;font-weight:950!important;letter-spacing:-.035em;display:flex;align-items:center;gap:8px;white-space:nowrap; }
        .gc-status-symbol { width:22px;height:22px;display:inline-grid;place-items:center;border-radius:8px;font-size:.72rem!important;font-weight:950; }
        .gc-status-symbol.pago { background:color-mix(in srgb,var(--success) 16%,transparent);color:var(--success); }
        .gc-status-symbol.parcial { background:rgba(245,158,11,.16);color:#e9a008; }
        .gc-status-symbol.sem-pagamento { background:color-mix(in srgb,var(--danger) 15%,transparent);color:var(--danger); }
        .tree-body { padding:0 10px 10px!important; }
        .sub-tree-card { border-radius:13px!important;margin:7px 0!important;overflow:hidden; }
        .sub-tree-header { padding:10px 11px!important;font-size:.76rem!important;font-weight:850; }
        .t-row { min-height:48px!important;padding:8px 10px!important;border-bottom:1px solid color-mix(in srgb,var(--border) 72%,transparent)!important;gap:8px; }
        .t-desc strong { font-size:.78rem!important;line-height:1.25; }
        .t-desc span { font-size:.63rem!important;line-height:1.3; }
        .t-val { font-size:.82rem!important;font-weight:900!important;white-space:nowrap; }
        .gc215-intelligence { position:relative;overflow:hidden;margin:0 0 14px;padding:17px;border-radius:24px;border:1px solid color-mix(in srgb,var(--primary) 25%,var(--border));background:linear-gradient(145deg,color-mix(in srgb,var(--surface) 96%,var(--primary)),var(--surface) 55%,color-mix(in srgb,var(--surface) 88%,#0b1220));box-shadow:0 18px 38px rgba(0,0,0,.17); }
        .gc215-intelligence:before { content:"";position:absolute;width:210px;height:210px;border-radius:50%;right:-95px;top:-125px;background:color-mix(in srgb,var(--primary) 15%,transparent);filter:blur(2px);pointer-events:none; }
        .gc215-intel-head { position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:12px; }
        .gc215-eyebrow { display:block;color:var(--primary);font-size:.59rem;font-weight:950;letter-spacing:.13em;margin-bottom:5px; }
        .gc215-intel-head h3 { margin:0;color:var(--text);font-size:1.12rem;letter-spacing:-.045em;font-weight:950; }
        .gc215-intel-head p { margin:5px 0 0;color:var(--text-light);font-size:.68rem;line-height:1.4;max-width:265px; }
        .gc215-open-analysis { flex:none;width:39px;height:39px;border:1px solid color-mix(in srgb,var(--primary) 35%,var(--border));border-radius:13px;background:var(--gc215-soft);color:var(--primary);display:grid;place-items:center; }
        .gc215-open-analysis .material-icons-outlined { font-size:1.3rem; }
        .gc215-chart-shell { position:relative;margin-top:14px;padding:12px 11px 8px;border-radius:17px;background:color-mix(in srgb,var(--bg) 56%,transparent);border:1px solid color-mix(in srgb,var(--border) 70%,transparent); }
        .gc215-chart-meta { display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px; }
        .gc215-chart-meta span,.gc215-mini-label { color:var(--text-light);font-size:.56rem;font-weight:900;letter-spacing:.09em; }
        .gc215-chart-meta strong { color:var(--text);font-size:.83rem;font-weight:950; }
        .gc215-bars { height:112px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:9px;align-items:end; }
        .gc215-bar-col { min-width:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px; }
        .gc215-bar-value { font-size:.5rem;color:var(--text-light);font-weight:750;white-space:nowrap; }
        .gc215-bar-track { width:min(100%,27px);height:76px;display:flex;align-items:flex-end;border-radius:9px;background:color-mix(in srgb,var(--border) 55%,transparent);overflow:hidden; }
        .gc215-bar-fill { display:block;width:100%;min-height:3px;border-radius:8px;background:linear-gradient(180deg,var(--primary),color-mix(in srgb,var(--primary) 45%,var(--success)));transition:height .35s ease; }
        .gc215-bar-col.current .gc215-bar-fill { background:linear-gradient(180deg,var(--success),color-mix(in srgb,var(--success) 40%,var(--primary))); }
        .gc215-bar-month { color:var(--text-light);font-size:.57rem;font-weight:850; }
        .gc215-intel-bottom { display:grid;grid-template-columns:1fr auto 1fr;gap:13px;align-items:center;padding:13px 2px 9px; }
        .gc215-intel-bottom>div:not(.gc215-mini-separator) { min-width:0;display:flex;flex-direction:column;gap:3px; }
        .gc215-intel-bottom strong { color:var(--text);font-size:.82rem;font-weight:950;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
        .gc215-intel-bottom small { color:var(--text-light);font-size:.61rem; }
        .gc215-mini-separator { width:1px;height:35px;background:var(--border); }
        .gc215-insight-note { display:flex;align-items:flex-start;gap:8px;padding:9px 10px;border-radius:12px;background:color-mix(in srgb,var(--primary) 8%,transparent);color:var(--text-light);font-size:.66rem;line-height:1.4; }
        .gc215-insight-note .material-icons-outlined { color:var(--primary);font-size:1rem;flex:none; }
        #tela-calendario .calendar-header { padding:12px 44px!important;border-radius:15px;background:var(--gc215-soft);margin-bottom:10px; }
        #tela-calendario .calendar-grid { gap:5px!important; }
        #tela-calendario .cal-day { border-radius:11px!important;min-height:43px!important;border:1px solid var(--border); }
        #tela-calendario .cal-day-header { font-size:.61rem!important;font-weight:900;padding:7px 0; }
        #tela-extrato .card:first-child { padding:13px!important; }
        #tela-extrato .form-input { border-radius:12px!important;min-height:42px; }
        #lista-transacoes-container .t-row { min-height:57px!important;padding:10px 11px!important; }
        #tela-config .section-label { margin:18px 2px 8px!important;font-size:.64rem!important; }
        #tela-config .acc-card { border-radius:17px!important;margin-bottom:9px!important; }
        #tela-config .acc-head { min-height:53px!important;padding:12px 14px!important; }
        #tela-config .acc-title { font-size:.8rem!important;font-weight:900!important; }
        #tela-config .acc-body { padding:12px 14px 14px!important; }
        .form-input, input, select, textarea { border-radius:12px!important; }
        .btn,.btn-primary,.btn-outline,.btn-small { border-radius:12px!important;font-weight:850!important; }
        .dock-wrapper { bottom:calc(9px + env(safe-area-inset-bottom))!important; }
        .dock { max-width:430px!important;padding:8px 14px!important;border-radius:23px!important;background:color-mix(in srgb,var(--surface) 91%,transparent)!important;backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:1px solid color-mix(in srgb,var(--border) 80%,transparent)!important;box-shadow:0 14px 38px rgba(0,0,0,.25)!important; }
        .dock-item { width:47px!important;height:43px!important;border-radius:14px!important; }
        .dock-item.active { background:var(--gc215-soft)!important;color:var(--primary)!important; }
        .dock-main { width:53px!important;height:53px!important;border-radius:18px!important;box-shadow:0 8px 22px color-mix(in srgb,var(--primary) 35%,transparent)!important; }
        .modal { border-radius:24px 24px 0 0!important; }
        @media(min-width:600px) { .app-container{padding-left:20px;padding-right:20px}.gc215-intelligence{padding:21px}.gc215-bars{height:132px}.gc215-bar-track{height:92px;width:34px} }
        @media(max-width:390px) { .app-container{padding-left:9px;padding-right:9px}.page-header h2{font-size:1.52rem!important}.gc215-intelligence{padding:13px}.gc215-intel-head h3{font-size:1rem}.gc215-bars{gap:5px}.gc215-bar-value{font-size:.45rem}.gc215-intel-bottom{gap:8px}.tree-header{padding:11px!important}.gc-status-value{font-size:.88rem!important} }
        @media(prefers-reduced-motion:no-preference){.gc215-open-analysis,.dock-item,.tree-card,.card{transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}.gc215-open-analysis:active{transform:scale(.94)}.tree-card:active{transform:translateY(-1px)}}
        /* Fim GestCard 2.1.5 */



        /* GESTCARD 2.1.6 — transformação de interface: hierarquia, leitura e fluxo */
        :root { --gc216-radius:20px; --gc216-line:color-mix(in srgb,var(--border) 76%,transparent); }
        body { letter-spacing:-.012em; }
        #page-title { font-size:1.42rem!important;letter-spacing:-.055em!important;font-weight:950!important; }
        #page-subtitle { font-size:.76rem!important;line-height:1.4; }
        #tela-dashboard { display:flex;flex-direction:column;gap:12px; }
        #tela-dashboard > .form-group:first-child { margin:0!important;padding:0 1px; }
        #dash-filtro-global { min-height:44px!important;border:1px solid var(--gc216-line)!important;border-radius:14px!important;background:var(--surface)!important;font-size:.78rem!important;font-weight:850!important; }
        #tela-dashboard .gc216-metrics { display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px!important;margin:0!important;padding:0!important; }
        #tela-dashboard .gc216-metrics .metric { min-width:0;min-height:94px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;padding:13px 11px!important;border:1px solid var(--gc216-line)!important;border-radius:17px!important;background:linear-gradient(155deg,color-mix(in srgb,var(--surface) 96%,var(--primary)),var(--surface) 72%)!important;box-shadow:0 8px 20px rgba(0,0,0,.09)!important; }
        #tela-dashboard .gc216-metrics .metric:first-child { border-top:2px solid color-mix(in srgb,var(--primary) 75%,transparent)!important; }
        #tela-dashboard .gc216-metrics .metric:nth-child(2) { border-top:2px solid color-mix(in srgb,var(--success) 75%,transparent)!important; }
        #tela-dashboard .gc216-metrics .metric:nth-child(3) { border-top:2px solid color-mix(in srgb,var(--danger) 75%,transparent)!important; }
        #tela-dashboard .gc216-metrics .metric small { font-size:.62rem!important;letter-spacing:.035em;font-weight:850!important;color:var(--text-light)!important; }
        #tela-dashboard .gc216-metrics .metric strong { font-size:clamp(.88rem,3.2vw,1.12rem)!important;line-height:1.1;letter-spacing:-.045em;overflow-wrap:anywhere; }
        #tela-dashboard .gc215-intelligence { margin:0!important;padding:18px!important;border-radius:23px!important;border:1px solid color-mix(in srgb,var(--primary) 28%,var(--border))!important;box-shadow:0 14px 32px rgba(0,0,0,.15)!important; }
        #tela-dashboard .gc215-intel-head h3 { font-size:1.18rem!important; }
        #tela-dashboard .gc215-chart-shell { margin-top:16px!important; }
        #tela-dashboard .gc216-people-panel { margin:0!important;padding:11px!important;border-radius:21px!important; }
        #tela-dashboard .gc216-people-panel .dash-tabs { padding:4px!important;gap:5px!important;background:color-mix(in srgb,var(--bg) 76%,var(--surface));border:1px solid var(--gc216-line);border-radius:14px; }
        #tela-dashboard .gc216-people-panel .dash-tab-btn { min-height:39px!important;border-radius:11px!important;font-size:.68rem!important;font-weight:900!important; }
        #lista-arvore-saldos { padding-top:7px; }
        #lista-arvore-saldos .sub-tree-header { border-radius:13px!important;margin-top:8px; }
        #lista-arvore-saldos .t-row { min-height:55px!important;padding:9px 10px!important;border-radius:12px;margin:3px 0;border:1px solid color-mix(in srgb,var(--border) 48%,transparent)!important;background:color-mix(in srgb,var(--surface) 94%,var(--bg))!important; }
        #lista-arvore-saldos .t-val { font-size:.91rem!important;letter-spacing:-.035em; }
        #tela-calendario > .card:first-child { padding:13px!important;border-radius:21px!important; }
        #tela-calendario .metric-grid { gap:7px!important; }
        #tela-calendario .metric { min-height:74px;padding:10px 8px!important;border-radius:14px!important; }
        #tela-calendario .metric strong { font-size:.91rem!important; }
        #tela-extrato > .card:first-child { border-radius:20px!important; }
        #tela-extrato #extrato-barra-sel { border-radius:15px!important;background:color-mix(in srgb,var(--surface) 94%,var(--primary))!important;border-color:var(--gc216-line)!important; }
        #lista-transacoes-container .t-row { border-radius:13px!important;margin:4px 0!important;border:1px solid color-mix(in srgb,var(--border) 55%,transparent)!important;background:var(--surface)!important; }
        #tela-config .section-label { padding-left:3px;letter-spacing:.11em!important; }
        #tela-config .acc-card { overflow:hidden;border:1px solid var(--gc216-line)!important; }
        #tela-config .acc-head { min-height:55px!important; }
        .form-input, input, select, textarea { min-height:42px; }
        .btn,.btn-primary,.btn-outline,.btn-small { min-height:39px; }
        @media (max-width:360px) {
          #tela-dashboard .gc216-metrics { gap:5px!important; }
          #tela-dashboard .gc216-metrics .metric { min-height:86px;padding:10px 7px!important; }
          #tela-dashboard .gc216-metrics .metric strong { font-size:.82rem!important; }
          #tela-dashboard .gc215-intelligence { padding:14px!important; }
        }
        @media (min-width:700px) {
          #tela-dashboard .gc216-metrics .metric { min-height:108px;padding:17px!important; }
          #tela-dashboard .gc216-metrics .metric strong { font-size:1.35rem!important; }
          #tela-dashboard .gc215-intelligence { padding:23px!important; }
        }
        /* Fim GestCard 2.1.6 */

        /* ===== GESTCARD 3.0 DIPLOMATA — acabamento compacto =====
        /* Reduz alturas e intervalos em cascata, sem esconder conteúdo ou reduzir áreas de toque essenciais. */
        .app-container { padding-top:7px!important; padding-bottom:calc(88px + env(safe-area-inset-bottom))!important; }
        .page-header { padding-top:3px!important; padding-bottom:8px!important; margin-bottom:2px!important; }
        .page-header .brand-line { margin-bottom:4px!important; }
        .header-profile { margin-bottom:5px!important; }
        #page-title,.page-header h2 { line-height:1.08!important; margin-bottom:3px!important; }
        #page-subtitle,.page-header p { line-height:1.28!important; margin-top:2px!important; }
        .card { padding:9px 10px!important; margin-bottom:7px!important; border-radius:14px!important; }
        #tela-dashboard { gap:7px!important; }
        #tela-dashboard > .metric-grid,
        #tela-dashboard .gc216-metrics { gap:6px!important; margin:0 0 2px!important; }
        #tela-dashboard .gc216-metrics .metric,
        #tela-dashboard > .metric-grid .metric { min-height:66px!important; padding:8px 7px!important; border-radius:12px!important; gap:4px!important; }
        #tela-dashboard .gc216-metrics .metric small,
        #tela-dashboard > .metric-grid .metric small { font-size:.59rem!important; line-height:1.1!important; }
        #tela-dashboard .gc216-metrics .metric strong,
        #tela-dashboard > .metric-grid .metric strong { font-size:clamp(.86rem,3.5vw,1.08rem)!important; line-height:1.08!important; }
        #tela-dashboard .gc215-intelligence { padding:11px!important; border-radius:16px!important; }
        #tela-dashboard .gc215-intel-head h3 { font-size:1rem!important; }
        #tela-dashboard .gc215-intel-head p { margin-top:3px!important; line-height:1.25!important; }
        #tela-dashboard .gc215-open-analysis { width:34px!important; height:34px!important; }
        #tela-dashboard .gc215-chart-shell { margin-top:8px!important; padding:8px 8px 5px!important; }
        #tela-dashboard .gc215-bars { height:84px!important; gap:5px!important; }
        #tela-dashboard .gc215-bar-track { height:55px!important; }
        #tela-dashboard .gc215-intel-bottom { padding:8px 2px 6px!important; gap:8px!important; }
        #tela-dashboard .gc215-insight-note { padding:7px 8px!important; line-height:1.28!important; }
        .metric-grid { gap:6px!important; margin-bottom:7px!important; }
        .metric { min-height:58px!important; padding:7px 6px!important; border-radius:11px!important; }
        .metric small { line-height:1.12!important; }
        .tree-card { margin:4px 0!important; border-radius:11px!important; }
        .tree-header { min-height:36px!important; padding:5px 8px!important; gap:6px!important; }
        .tree-person-info { font-size:.82rem!important; }
        .gc-status-value { font-size:.88rem!important; gap:5px!important; }
        .gc-status-symbol { width:17px!important; height:17px!important; font-size:.64rem!important; }
        .tree-body { padding:0 6px 6px!important; }
        .sub-tree-card { margin:3px 0!important; border-radius:9px!important; }
        .sub-tree-header { min-height:30px!important; padding:4px 7px!important; }
        #lista-arvore-saldos .t-row,
        .sub-tree-body .t-row,
        .t-row { min-height:35px!important; padding:4px 6px!important; margin:1px 0!important; gap:6px!important; border-radius:7px!important; }
        .t-desc strong { font-size:.75rem!important; line-height:1.12!important; }
        .t-desc span { font-size:.64rem!important; line-height:1.12!important; }
        .t-val,#lista-arvore-saldos .t-val { font-size:.84rem!important; }
        .dash-tabs { margin-bottom:6px!important; padding:3px!important; gap:3px!important; }
        .dash-tab-btn { min-height:32px!important; padding:5px 3px!important; font-size:.65rem!important; }
        .section-label { margin:8px 0 4px!important; }
        .form-group { margin-bottom:7px!important; }
        .form-input, input, select, textarea { min-height:37px!important; padding-top:7px!important; padding-bottom:7px!important; }
        .btn,.btn-primary,.btn-outline,.btn-small { min-height:35px!important; padding-top:7px!important; padding-bottom:7px!important; }
        #tela-extrato > .card:first-child { padding:9px!important; }
        #tela-extrato .form-input { min-height:37px!important; }
        #lista-transacoes-container .t-row { min-height:39px!important; padding:5px 7px!important; margin:2px 0!important; }
        #lista-transacoes-container .check-item { padding:5px 7px!important; margin-bottom:3px!important; gap:6px!important; }
        .ext-grupo { padding:5px 4px 4px!important; margin-top:5px!important; }
        #tela-calendario > .card:first-child { padding:9px!important; }
        #tela-calendario .calendar-header { min-height:37px!important; padding:6px 36px!important; margin-bottom:6px!important; }
        #tela-calendario .calendar-grid { gap:3px!important; }
        #tela-calendario .cal-day { min-height:34px!important; padding:2px!important; border-radius:6px!important; }
        #tela-calendario .metric { min-height:53px!important; padding:6px!important; }
        #tela-config .section-label { margin:10px 2px 4px!important; }
        #tela-config .acc-card { margin-bottom:5px!important; border-radius:11px!important; }
        #tela-config .acc-head { min-height:39px!important; padding:7px 9px!important; gap:7px!important; }
        #tela-config .acc-title { font-size:.76rem!important; }
        #tela-config .acc-body { padding:7px 9px 8px!important; }
        #tela-config .aj-linha,.aj-linha { padding:5px 0!important; }
        .gc214-panel,.gc214-insights { padding:9px!important; margin:7px 0!important; }
        .gc214-kpis { gap:6px!important; margin:7px 0 8px!important; }
        .gc214-kpi { padding:8px!important; gap:3px!important; }
        .gc214-category { margin:8px 0!important; }
        .dock-wrapper { bottom:calc(6px + env(safe-area-inset-bottom))!important; }
        .dock { padding:4px 9px!important; }
        .dock-item { height:38px!important; }
        .dock-main { width:46px!important; height:46px!important; }
        @media(max-width:420px) {
          .app-container { padding-left:8px!important; padding-right:8px!important; }
          #tela-dashboard .gc216-metrics .metric,
          #tela-dashboard > .metric-grid .metric { min-height:61px!important; padding:7px 5px!important; }
          #tela-dashboard .gc216-metrics .metric strong,
          #tela-dashboard > .metric-grid .metric strong { font-size:clamp(.78rem,3.4vw,.98rem)!important; }
          .tree-header { min-height:34px!important; }
          #tela-calendario .cal-day { min-height:31px!important; }
        }
        @media(min-width:700px) {
          .app-container { padding-top:10px!important; }
          #tela-dashboard .gc216-metrics .metric,
          #tela-dashboard > .metric-grid .metric { min-height:72px!important; }
        }
        /* Fim do acabamento Diplomata. */


        /* 3.2.15 — Visão: rótulos maiores e linhas mais compactas, mantendo o seletor de período. */
        #tela-dashboard .gc216-people-panel .dash-tab-btn { font-size:clamp(.88rem,3.4vw,1rem)!important; font-weight:950!important; letter-spacing:0!important; min-height:34px!important; padding:4px 5px!important; }
        #tela-dashboard .tree-card { margin-bottom:1px!important; }
        #tela-dashboard .tree-header { min-height:30px!important; padding:3px 8px!important; gap:6px!important; }
        #tela-dashboard .tree-body { padding:0 4px 2px!important; }
        #tela-dashboard .sub-tree-card { margin-top:1px!important; }
        #tela-dashboard .sub-tree-header { min-height:25px!important; padding:2px 6px!important; }
        #tela-dashboard .sub-tree-body { padding:0 3px!important; }
        #tela-dashboard .sub-tree-body .t-row { padding:1px 3px!important; min-height:0!important; }
        #tela-dashboard .sub-tree-body .t-desc strong { line-height:1.05!important; }
        #tela-dashboard .sub-tree-body .t-desc span { line-height:1.05!important; margin-top:0!important; }
        #tela-extrato #ext-cartoes-chips, #tela-calendario #cal-cartoes-chips { display:flex; flex-wrap:nowrap!important; gap:6px; overflow-x:auto; overflow-y:hidden; white-space:nowrap; -webkit-overflow-scrolling:touch; scrollbar-width:none; padding:2px 1px 6px; margin:2px 0 5px!important; }
        #tela-extrato #ext-cartoes-chips::-webkit-scrollbar, #tela-calendario #cal-cartoes-chips::-webkit-scrollbar { display:none; }
        #dash-filtro-global { min-height:38px!important; height:38px!important; padding:4px 10px!important; font-size:1.05rem!important; font-weight:950!important; letter-spacing:.02em; }

    </style>
<style>

/* GestCard 3.1 Executive — organização real do Ajuste + densidade legível */
#tela-config .gc31-settings-home{margin:0 0 12px;padding:13px;border:1px solid color-mix(in srgb,var(--primary) 24%,var(--border));border-radius:18px;background:linear-gradient(145deg,color-mix(in srgb,var(--primary) 7%,var(--surface)),var(--surface) 72%);}
#tela-config .gc31-home-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:11px;}
#tela-config .gc31-home-head strong{font-size:.91rem;font-weight:950;letter-spacing:-.02em;color:var(--text);}
#tela-config .gc31-home-head small{font-size:.65rem;color:var(--text-light);font-weight:700;}
#tela-config .gc31-category-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;}
#tela-config .gc31-category{min-width:0;min-height:94px;padding:10px 6px 9px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:var(--text);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;text-align:center;cursor:pointer;transition:border-color .16s,background .16s,transform .16s;}
#tela-config .gc31-category:active{transform:scale(.97);}
#tela-config .gc31-category.active{border:1.5px solid var(--primary);background:color-mix(in srgb,var(--primary) 10%,var(--surface));box-shadow:0 4px 13px color-mix(in srgb,var(--primary) 13%,transparent);}
#tela-config .gc31-category-icon{width:43px;height:43px;border-radius:13px;display:grid;place-items:center;background:color-mix(in srgb,var(--primary) 12%,var(--surface));color:var(--primary);}
#tela-config .gc31-category-icon .material-icons-outlined{font-size:27px!important;}
#tela-config .gc31-category.active .gc31-category-icon{background:var(--primary);color:white;}
#tela-config .gc31-category-label{font-size:.68rem;line-height:1.15;font-weight:850;overflow-wrap:anywhere;}
#tela-config .gc31-category-count{font-size:.57rem;color:var(--text-light);font-weight:750;margin-top:-4px;}
#tela-config .gc31-panel-head{display:flex;align-items:center;gap:10px;padding:3px 2px 10px;margin:0 0 8px;border-bottom:1px solid var(--border);}
#tela-config .gc31-panel-head .gc31-panel-icon{width:38px;height:38px;flex:none;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--primary) 12%,var(--surface));color:var(--primary);}
#tela-config .gc31-panel-head .gc31-panel-icon .material-icons-outlined{font-size:23px!important;}
#tela-config .gc31-panel-head strong{display:block;font-size:.96rem;font-weight:950;color:var(--text);}
#tela-config .gc31-panel-head small{display:block;margin-top:2px;font-size:.64rem;color:var(--text-light);}
#tela-config .gc31-category-panel{display:none;}
#tela-config .gc31-category-panel.active{display:block;animation:gc31-in .18s ease-out;}
@keyframes gc31-in{from{opacity:.5;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
#tela-config .gc31-category-panel>.card{margin-bottom:8px!important;}
/* Cards mais baixos; números e títulos ganham hierarquia e leitura */
.tela:not(#tela-config) .card{padding:9px 10px!important;margin-bottom:7px!important;border-radius:13px!important;}
.tela:not(#tela-config) .metric-grid{gap:7px!important;margin-bottom:8px!important;}
#tela-dashboard>.metric-grid .metric{min-height:72px!important;padding:9px 9px!important;border-radius:14px!important;}
#tela-dashboard>.metric-grid .metric strong{font-size:clamp(1.02rem,4.2vw,1.32rem)!important;line-height:1.12!important;}
#tela-dashboard>.metric-grid .metric small{font-size:.66rem!important;line-height:1.15!important;}
.tela:not(#tela-config) .card h3,.tela:not(#tela-config) .card h4{line-height:1.2;}
#lista-transacoes-container .card{padding:8px 9px!important;margin-bottom:6px!important;}
#lista-transacoes-container .card strong{font-size:1rem!important;}
#tela-config .gc31-category-panel .acc-head{min-height:49px!important;padding:9px 11px!important;gap:10px!important;}
#tela-config .gc31-category-panel .acc-head>.material-icons-outlined:first-child{font-size:1.45rem!important;}
#tela-config .gc31-category-panel .acc-title{font-size:.88rem!important;line-height:1.18!important;}
#tela-config .gc31-category-panel .acc-body{padding:10px 11px 12px!important;}
#tela-config .gc31-category-panel .section-label{margin:8px 0 6px!important;}
@media(min-width:700px){#tela-config .gc31-category-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;}#tela-config .gc31-category{min-height:102px;}#tela-config .gc31-category-label{font-size:.74rem;}}
@media(max-width:380px){#tela-config .gc31-category-grid{gap:6px;}#tela-config .gc31-category{min-height:86px;padding:8px 4px;}#tela-config .gc31-category-icon{width:39px;height:39px;}#tela-config .gc31-category-label{font-size:.62rem;}}

</style>
<style id="gc32-final-fixes">
/* GESTCARD 3.2.1 — compactação real da Visão: aproximadamente metade da altura anterior. */
#tela-dashboard .gc216-metrics{gap:4px!important;margin:4px 0 6px!important}
#tela-dashboard .gc216-metrics .metric{height:40px!important;min-height:40px!important;padding:3px 6px!important;margin:0!important;border-radius:8px!important;display:flex!important;flex-direction:column!important;justify-content:center!important;gap:2px!important}
#tela-dashboard .gc216-metrics .metric small{font-size:.52rem!important;line-height:1!important;margin:0!important}
#tela-dashboard .gc216-metrics .metric strong{font-size:clamp(.96rem,4.1vw,1.12rem)!important;line-height:1!important;margin:0!important}
#tela-dashboard .gc216-people-panel{padding:5px 6px!important;margin:4px 0 6px!important;border-radius:9px!important}
#tela-dashboard .gc216-people-panel .dash-tabs{gap:3px!important;margin:0 0 4px!important}
#tela-dashboard .gc216-people-panel .dash-tab-btn{min-height:25px!important;padding:3px 6px!important;font-size:.59rem!important;line-height:1!important}
#tela-dashboard #lista-arvore-saldos .tree-card{margin:2px 0!important;border-radius:7px!important}
#tela-dashboard #lista-arvore-saldos .tree-header{min-height:22px!important;height:auto!important;padding:2px 6px!important;gap:4px!important;line-height:1.05!important}
#tela-dashboard #lista-arvore-saldos .sub-tree-card{margin:1px 0!important;border-radius:6px!important}
#tela-dashboard #lista-arvore-saldos .sub-tree-header{min-height:20px!important;height:auto!important;padding:1px 5px!important;line-height:1.05!important}
#tela-dashboard #lista-arvore-saldos .sub-tree-body .t-row{min-height:20px!important;height:auto!important;padding:1px 4px!important;gap:3px!important;line-height:1.05!important}
#tela-dashboard #lista-arvore-saldos .t-desc strong{font-size:.69rem!important;line-height:1.02!important}
#tela-dashboard #lista-arvore-saldos .t-desc span{font-size:.51rem!important;line-height:1!important;margin:0!important}
#tela-dashboard #lista-arvore-saldos .t-val{font-size:.74rem!important;line-height:1!important;white-space:nowrap!important}
#tela-dashboard #lista-arvore-saldos .gc-status-dot,#tela-dashboard #lista-arvore-saldos .gc-status-symbol{transform:scale(.86);transform-origin:center}
@media(max-width:390px){#tela-dashboard .gc216-metrics .metric{height:37px!important;min-height:37px!important;padding:2px 4px!important}#tela-dashboard .gc216-metrics .metric strong{font-size:.94rem!important}#tela-dashboard #lista-arvore-saldos .sub-tree-body .t-row{min-height:19px!important;padding:1px 3px!important}}
/* Ajustes: normalização visual de todos os títulos e nomes de ferramentas. */
#tela-config .section-label,#tela-config .acc-title,#tela-config .gc31-category-label,#tela-config .gc31-category-title,#tela-config .gc31-category-name,#tela-config .gc31-panel-title,#tela-config .gc31-panel-head strong,#tela-config .gc31-panel-head small,#tela-config .tool-title,#tela-config .config-title,#tela-config [data-category-title],#tela-config .menu-category-title,#tela-config .acc-body h1,#tela-config .acc-body h2,#tela-config .acc-body h3,#tela-config .acc-body h4,#tela-config .acc-body label,#tela-config .acc-body button:not(.material-icons-outlined){text-transform:uppercase!important}
#tela-config .acc-head .acc-title{letter-spacing:.035em!important}
/* 3.2.3 — barra do Extrato: hierarquia limpa e três ações com dimensões idênticas. */
#tela-extrato #extrato-barra-sel.gc323-extrato-barra{box-sizing:border-box;width:100%;gap:10px!important}
#tela-extrato .gc323-extrato-resumo{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-width:0}
#tela-extrato .gc323-extrato-total{display:flex;flex-direction:column;gap:2px;min-width:0}
#tela-extrato .gc323-extrato-total strong{font-size:.75rem;line-height:1.1;color:var(--primary);text-transform:uppercase}
#tela-extrato .gc323-extrato-total span{font-size:1rem;line-height:1.1;font-weight:900}
#tela-extrato .gc323-selecionar{flex:0 0 auto;min-height:30px;padding:5px 9px!important;font-size:.62rem!important;line-height:1!important;border-radius:6px!important;white-space:nowrap}
#tela-extrato .gc323-extrato-acoes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;width:100%;align-items:stretch}
#tela-extrato .gc323-extrato-acoes button{box-sizing:border-box;display:flex!important;flex-direction:row;align-items:center;justify-content:center;gap:5px;width:100%;min-width:0;height:38px;min-height:38px;max-height:38px;padding:0 5px!important;margin:0!important;border-radius:7px!important;font-size:.65rem!important;font-weight:800!important;line-height:1!important;white-space:nowrap;overflow:hidden}
#tela-extrato .gc323-extrato-acoes button .material-icons-outlined{font-size:16px!important;line-height:1;flex:0 0 auto}
#tela-extrato .gc323-extrato-acoes button span:last-child{overflow:hidden;text-overflow:clip}
@media(max-width:390px){#tela-extrato #extrato-barra-sel.gc323-extrato-barra{padding:8px!important;gap:8px!important}#tela-extrato .gc323-extrato-acoes{gap:5px}#tela-extrato .gc323-extrato-acoes button{height:36px;min-height:36px;max-height:36px;gap:3px;padding:0 2px!important;font-size:.57rem!important}#tela-extrato .gc323-extrato-acoes button .material-icons-outlined{font-size:14px!important}#tela-extrato .gc323-selecionar{font-size:.58rem!important;padding:5px 7px!important}}
@media(max-width:340px){#tela-extrato .gc323-extrato-acoes{gap:4px}#tela-extrato .gc323-extrato-acoes button{font-size:.52rem!important;gap:2px;padding:0 1px!important}}
/* 3.2.4 — ações do Extrato com dimensões idênticas e sem interferência dos estilos globais */
#tela-extrato .gc323-extrato-acoes{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;align-items:stretch!important}
#tela-extrato .gc323-extrato-acoes>button{width:100%!important;height:40px!important;min-height:40px!important;max-height:40px!important;min-width:0!important;margin:0!important;padding:0 4px!important;display:flex!important;align-items:center!important;justify-content:center!important;flex-direction:row!important;gap:5px!important;box-sizing:border-box!important;border-radius:8px!important;line-height:1!important;font-size:clamp(9px,2.5vw,11px)!important;white-space:nowrap!important;overflow:hidden!important}
#tela-extrato .gc323-extrato-acoes>button .material-icons-outlined{font-size:16px!important;line-height:1!important;flex:0 0 auto!important}
#tela-extrato .gc323-extrato-acoes>button span:last-child{display:inline-block!important;overflow:visible!important;text-overflow:clip!important;white-space:nowrap!important}
@media(max-width:360px){#tela-extrato .gc323-extrato-acoes{gap:5px!important}#tela-extrato .gc323-extrato-acoes>button{gap:3px!important;font-size:9px!important}}
</style>

<style id="gc-month-navigation-3218">
.gc-month-control{display:flex;flex-direction:column;align-items:stretch;gap:5px;margin:3px 0 10px!important}
.gc-month-picker{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;align-items:center;gap:8px;min-height:44px}
.gc-month-picker button{height:40px;border:1px solid color-mix(in srgb,var(--primary) 30%,var(--border));border-radius:12px;background:var(--surface);color:var(--primary);font-size:1.75rem;font-weight:800;line-height:1;cursor:pointer}
.gc-month-picker strong{display:block;text-align:center;color:var(--primary);font-size:1.08rem;font-weight:950;letter-spacing:.035em;line-height:1.1}
.gc-period-toggle{align-self:center;border:0;background:transparent;color:var(--primary);font-size:.69rem;font-weight:850;letter-spacing:.035em;padding:4px 9px;cursor:pointer}
#tela-extrato .gc-month-control{margin:0 0 8px!important}
#tela-dashboard .gc-month-control{margin:0 0 8px!important}
</style>
</head>
<body>

<!-- TELA DE LOGIN / LOCK COM PRIVACIDADE -->
<div id="overlay-sync" style="display:none; position:fixed; inset:0; z-index:9998; background:rgba(8,12,24,0.95); align-items:center; justify-content:center; text-align:center; padding:30px; color:#fff;">
    <div>
        <span class="material-icons-outlined" style="font-size:46px; display:inline-block; animation: girar 1.4s linear infinite;">cloud_sync</span>
        <h3 id="overlay-sync-titulo" style="margin:10px 0;">Baixando seus dados…</h3>
        <p id="overlay-sync-msg" style="opacity:0.8; font-size:0.85rem; line-height:1.4;"></p>
        <button id="overlay-sync-btn" class="btn btn-primary" style="display:none; margin-top:14px;" onclick="mostrarOverlaySync(); sincronizarManual(false, false)">TENTAR DE NOVO</button>
        <button id="overlay-sync-fechar" class="btn btn-outline" style="display:none; margin-top:10px;" onclick="esconderOverlaySync()">CONTINUAR SEM BAIXAR</button>
    </div>
</div>
    <div id="tela-lock" style="display: none;">
    <div style="text-align: center; margin-bottom: 20px; width: 100%; max-width: 300px;">
        <div class="brand-mark" style="width: 60px; height: 60px; font-size: 1.8rem; margin: 0 auto 10px; border-radius: 14px;">GC</div>
        <h2 style="color: var(--text); margin: 0; font-weight: 900; letter-spacing: 1px; font-size: 1.4rem;" id="login-main-title">ACESSO SEGURO</h2>
        <p style="color: var(--text-light); font-size: 0.85rem; margin: 5px 0 15px;" id="login-subtitle">Informe seus dados para continuar</p>
        <p id="login-aviso-novo" style="display:none; color: var(--text-light); font-size: 0.72rem; line-height: 1.4; margin: -6px 0 14px; padding: 8px 10px; border: 1px dashed var(--border); border-radius: 10px;">Este aparelho ainda não tem nenhum usuário. O acesso criado aqui é o administrador <strong>só deste aparelho</strong>: os dados não vêm de outros aparelhos até a nuvem do app ser configurada. Para entrar com um usuário que já existe, use o mesmo nome e depois baixe a sua aba em Ajuste.</p>
    </div>
    
    <div id="login-form-area" class="login-box">
        <div class="form-group">
            <label style="color: var(--primary);">NOME DO SEU PERFIL</label>
            <input type="text" id="login-nome" class="form-input up-text" placeholder="Ex: NETO" style="margin-bottom: 12px; font-size:1.1rem;">
        </div>
        <div class="form-group">
            <label style="color: var(--primary);">PIN DE ACESSO</label>
            <input type="password" id="login-pin" class="form-input" placeholder="4 DÍGITOS" inputmode="numeric" maxlength="4" style="margin-bottom: 15px; font-size:1.1rem; letter-spacing: 4px;">
        </div>
        <label style="display:flex; align-items:center; gap:8px; margin:0 0 14px; font-size:0.8rem; color:var(--text-light); cursor:pointer;"><input type="checkbox" id="login-manter" checked style="width:18px; height:18px; accent-color: var(--primary);"> Manter conectado neste aparelho</label>
        <button class="btn btn-primary" onclick="tentarLogin()">ENTRAR</button>
        <div style="text-align:center; margin-top:10px;"><a href="#" onclick="esqueciPin(); return false;" style="color:var(--text-light); font-size:0.78rem; text-decoration:underline;">Esqueci meu PIN</a></div>
        
        <div id="btn-importar-login" style="margin-top: 15px; text-align: center; border-top: 1px dashed var(--border); padding-top: 15px;">
            <p style="font-size: 0.75rem; color: var(--text-light); margin-bottom: 8px;">Primeiro acesso ou tem backup?</p>
            <button class="btn-small" style="width:100%; padding: 10px;" onclick="document.getElementById('primeiro-file').click()"><span class="material-icons-outlined" style="font-size:1rem; margin-right:4px;">upload_file</span> IMPORTAR BACKUP / PLANILHA</button>
            <input type="file" id="primeiro-file" accept=".json,.xlsx,.xls" onchange="importarBackup(event)" style="display:none;">
        </div>
    </div>
</div>

<!-- ENVELOPE PRINCIPAL DO APLICATIVO -->
<div id="tela-bloqueio">
    <div class="brand-mark" style="width:54px; height:54px; font-size:1.3rem;">GC</div>
    <div style="font-size:0.7rem; letter-spacing:.12em; color:var(--text-light); font-weight:800;">APP BLOQUEADO</div>
    <div id="bloq-nome" style="font-weight:900; font-size:1.1rem; color:var(--primary);"></div>
    <div class="pin-dots" id="bloq-dots"><span></span><span></span><span></span><span></span></div>
    <div id="bloq-msg" style="min-height:18px; font-size:0.8rem; color:var(--danger); font-weight:700;"></div>
    <div class="pin-pad">
        <button class="pin-key" onclick="digitarPinBloqueio('1')">1</button><button class="pin-key" onclick="digitarPinBloqueio('2')">2</button><button class="pin-key" onclick="digitarPinBloqueio('3')">3</button>
        <button class="pin-key" onclick="digitarPinBloqueio('4')">4</button><button class="pin-key" onclick="digitarPinBloqueio('5')">5</button><button class="pin-key" onclick="digitarPinBloqueio('6')">6</button>
        <button class="pin-key" onclick="digitarPinBloqueio('7')">7</button><button class="pin-key" onclick="digitarPinBloqueio('8')">8</button><button class="pin-key" onclick="digitarPinBloqueio('9')">9</button>
        <span></span><button class="pin-key" onclick="digitarPinBloqueio('0')">0</button><button class="pin-key" onclick="apagarPinBloqueio()"><span class="material-icons-outlined">backspace</span></button>
    </div>
    <button class="btn-small" style="margin-top:8px;" onclick="fazerLogout()">Trocar de usuário</button>
</div>

<div id="app-wrapper" style="display: none; opacity: 0; transition: opacity 0.3s ease;">

    <!-- BOTÃO DE TEMA VOLTOU -->
    <div class="theme-btn" onclick="mudarTema()" title="Mudar Cores"><span class="material-icons-outlined" style="font-size:1.2rem;">palette</span></div>
    <div class="ajuste-btn" id="btn-ajuste" onclick="abrirAjuste()" title="Ajuste" aria-label="Ajuste"><span class="material-icons-outlined" style="font-size:1.2rem;">tune</span></div>

    <div class="modal-overlay" id="modal-overlay" onclick="fecharModais()"></div>

    <!-- DOCK COM 5 ÍCONES (CADASTROS E AJUSTES SUPER VISÍVEL) -->
    <div class="dock-wrapper">
        <div class="dock" id="dock">
            <div class="dock-item" id="icon-dashboard" onclick="mudarTela('dashboard','Visão Geral')" title="Visão Geral"><span class="material-icons-outlined">space_dashboard</span></div>
            <div class="dock-item" id="icon-calendario" onclick="mudarTela('calendario','Calendário')" title="Calendário"><span class="material-icons-outlined">event_note</span></div>
            <button class="dock-main" onclick="abrirModalLancamento()"><span class="material-icons-outlined">add</span></button>
            <div class="dock-item" id="icon-extrato" onclick="mudarTela('extrato','Cobranças e Extrato')"><span class="material-icons-outlined">receipt_long</span></div>
            <div class="dock-item" id="icon-analises" onclick="mudarTela('analises','Central de Inteligência')" title="Central de Inteligência"><span class="material-icons-outlined">query_stats</span></div>
        </div>
    </div>

    <!-- CALCULADORA MODAL -->
    <div class="calc-modal" id="modal-calc">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
            <h3 style="margin:0; color:var(--primary); font-size:1.1rem; text-transform: uppercase;">Calculadora Rápida</h3>
            <button class="btn-small" style="padding: 6px 12px; border:none; background:var(--bg);" onclick="fecharCalc()"><span class="material-icons-outlined">close</span></button>
        </div>
        <div id="calc-display" style="background:var(--bg); border:2px solid var(--border); padding:16px; border-radius:12px; font-size:1.8rem; text-align:right; margin-bottom:15px; font-weight: 800;">0</div>
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:8px;">
            <button class="calc-btn" onclick="cBtn('7')">7</button><button class="calc-btn" onclick="cBtn('8')">8</button><button class="calc-btn" onclick="cBtn('9')">9</button><button class="calc-btn" style="color:var(--danger); border-color:rgba(239,68,68,0.3);" onclick="cBtn('C')">C</button>
            <button class="calc-btn" onclick="cBtn('4')">4</button><button class="calc-btn" onclick="cBtn('5')">5</button><button class="calc-btn" onclick="cBtn('6')">6</button><button class="calc-btn" style="color:var(--primary); border-color:var(--border);" onclick="cBtn('/')">÷</button>
            <button class="calc-btn" onclick="cBtn('1')">1</button><button class="calc-btn" onclick="cBtn('2')">2</button><button class="calc-btn" onclick="cBtn('3')">3</button><button class="calc-btn" style="color:var(--primary); border-color:var(--border);" onclick="cBtn('*')">×</button>
            <button class="calc-btn" onclick="cBtn('.')">.</button><button class="calc-btn" onclick="cBtn('0')">0</button><button class="calc-btn" style="color:var(--primary); border-color:var(--border);" onclick="cBtn('-')">-</button><button class="calc-btn" style="color:var(--primary); border-color:var(--border);" onclick="cBtn('+')">+</button>
            <button class="btn btn-success" style="grid-column: span 4; font-size:1.1rem; margin-top:8px; padding: 16px;" onclick="cConfirmar()"><span class="material-icons-outlined" style="font-size:1.4rem;">done</span> USAR VALOR</button>
        </div>
    </div>

    <!-- MODAL LANÇAMENTO COMPLETO DA V2.1 -->
    <div class="modal" id="modal-lancamento">
        <button class="modal-close-btn" onclick="fecharModais()"><span class="material-icons-outlined" style="font-size:1.1rem;">close</span></button>
        <div class="modal-drag"></div>
        <div class="modal-tabs" style="margin-right: 30px;">
            <button class="tab-btn active" id="tab-desp" onclick="trocarAbaModal('desp')">🛒 COMPRA</button>
            <button class="tab-btn" id="tab-rec" onclick="trocarAbaModal('rec')">💰 RECEB.</button>
            <button class="tab-btn" id="tab-emp" onclick="trocarAbaModal('emp')">💲 ACORDO</button>
        </div>

        <!-- ABA DESPESA -->
        <div id="form-desp">
            <div class="form-group"><label>Cartão Utilizado</label><select id="cartao" class="form-input input-destaque-cartao up-text" onchange="avaliarViradaCompra()"></select></div>
            <div class="form-group"><label>Descrição Geral da Compra</label><input type="text" id="desc" class="form-input" placeholder="Ex: Compras no Supermercado"></div>
            <div class="form-group"><label>Categoria</label><select id="categoria-compra" class="form-input up-text" onchange="atualizarListaSubcat(this.value)"></select></div>
            <div class="form-group"><label>Subcategoria <span style="font-weight:400; text-transform:none;">(opcional)</span></label><input type="text" id="subcategoria-compra" class="form-input" list="dl-subcategorias" placeholder="Ex.: Feira, Remédios, Uber" autocomplete="off"><datalist id="dl-subcategorias"></datalist></div>
            <div class="edicao-field-row">
                <div class="form-group" style="margin-bottom:0;"><label>Data Exata</label><input type="date" id="data-compra-exata" class="form-input" onchange="atualizarMesRefCompra()"></div>
                <div class="form-group" style="margin-bottom:0;"><label>Mês na Fatura (1ª parcela)</label><input type="month" id="data-compra-ref" class="form-input" onchange="avaliarViradaCompra()"></div>
            </div>
            <div id="aviso-virada" style="display:none;"></div>
            
            <div class="form-group" style="margin-top: 15px;">
                <label>📸 Anexar Foto do Recibo</label>
                <label for="file-desp" class="comprovante-btn"><span class="material-icons-outlined">add_a_photo</span> Tocar para Fotografar</label>
                <input type="file" id="file-desp" accept="image/*" capture="environment" style="display:none;" onchange="processarImagem(this, 'preview-desp', 'btn-rm-desp', 'base64Desp')">
                <img id="preview-desp" class="img-preview">
                <button class="btn-small" id="btn-rm-desp" style="display:none; margin: 10px auto 0; width: 100%; color: var(--danger); border-color: var(--danger);" onclick="removerImagem('preview-desp', 'file-desp', 'btn-rm-desp', 'base64Desp')">🗑 REMOVER FOTO</button>
            </div>
            
            <div style="margin: 25px 0 15px; border-top: 2px dashed var(--border); padding-top: 15px;">
                <label style="font-size: 0.85rem; font-weight: 900; color: var(--primary); text-transform: uppercase; text-align: center; display: block;">👇 Divisão da Compra 👇</label>
            </div>

            <div id="pagadores-container"></div>
            <button class="btn btn-outline" style="margin-bottom:20px; border-style: dashed; padding: 14px; color: var(--text);" onclick="addPagador()"><span class="material-icons-outlined" style="font-size:1.4rem;">person_add</span> ADICIONAR OUTRA PESSOA</button>
            <button class="btn btn-primary" style="padding: 16px; font-size: 1.1rem;" onclick="salvarCompra()"><span class="material-icons-outlined">check_circle</span> FINALIZAR LANÇAMENTO</button>
        </div>

        <!-- ABA RECEBIMENTO -->
        <div id="form-rec" style="display: none;">
            <div class="form-group"><label>Quem está pagando / abatendo?</label><select id="pag-pessoa" class="form-input up-text" style="font-size: 1.2rem; color: var(--primary); border-color: var(--primary);" onchange="listarAcordosDaPessoa()"></select></div>
            <div class="form-group" id="pag-acordo-box" style="display:none;"><label>Este recebimento quita um acordo?</label><select id="pag-acordo" class="form-input up-text" style="font-size:0.85rem;" onchange="escolherAcordoQuitar()"></select></div>
            <div class="form-group"><label>O que é este recebimento/abatimento?</label><input type="text" id="pag-desc" class="form-input" placeholder="Ex: Abatimento de dívida ou PIX Fulano"></div>
            <div style="display: flex; gap: 10px;">
                <div class="form-group" style="flex: 2; margin-bottom:0;"><label id="pag-lbl-valor">Valor (R$)</label>
                    <div style="display: flex; gap: 6px;"><input type="number" id="pag-valor" class="form-input input-destaque-receita" step="0.01" oninput="atualizarDicaPag()" placeholder="0.00" style="padding: 10px;"><button class="btn-success" style="border-radius: 10px; width: 45px; border:none; display:flex; align-items:center; justify-content:center;" onclick="abrirCalc(this)"><span class="material-icons-outlined" style="font-size:1.3rem;">calculate</span></button></div>
                </div>
                <div class="form-group" style="flex: 1.5; margin-bottom:0;"><label>Tipo</label>
                    <select id="pag-tipo" class="form-input up-text" style="font-size: 0.9rem; font-weight: 900; padding: 12px 6px;" onchange="mudarTipoLancamentoGlobal(this, 'box-parcelas-pag')"><option value="1">À VISTA</option><option value="P">PARCELADO</option><option value="A">MENSALIDADE</option></select>
                </div>
                <div class="form-group box-parcelas-pag" style="flex: 0.8; margin-bottom:0; display:none;"><label>Vezes</label><input type="number" id="pag-parcelas" class="form-input" value="2" oninput="atualizarDicaPag()" style="font-size: 1.2rem; font-weight: 900; padding: 10px; text-align: center;"></div>
            </div>
            <div id="pag-dica-total" style="display:none; font-size:0.72rem; color:var(--text-light); margin-top:6px;"></div>
            <div class="edicao-field-row" style="margin-top: 15px;">
                <div class="form-group" style="margin-bottom:0;"><label>Data Exata</label><input type="date" id="pag-data" class="form-input" onchange="escolherAcordoQuitar()"></div>
                <div class="form-group" style="margin-bottom:0;"><label>Mês de referência na fatura</label><input type="month" id="pag-data-ref" class="form-input"></div>
            </div>
            
            <div class="form-group" style="margin-top: 15px;">
                <label>📸 Anexar Comprovante PIX</label>
                <label for="file-pag" class="comprovante-btn" style="border-color: var(--success); color: var(--success); background: rgba(16,185,129,0.05);"><span class="material-icons-outlined">add_a_photo</span> Tocar para Fotografar</label>
                <input type="file" id="file-pag" accept="image/*" style="display:none;" onchange="processarImagem(this, 'preview-pag', 'btn-rm-pag', 'base64Pag')">
                <img id="preview-pag" class="img-preview">
                <button class="btn-small" id="btn-rm-pag" style="display:none; margin: 10px auto 0; width: 100%; color: var(--danger); border-color: var(--danger);" onclick="removerImagem('preview-pag', 'file-pag', 'btn-rm-pag', 'base64Pag')">🗑 REMOVER FOTO</button>
            </div>
            <button class="btn btn-success" style="padding: 16px; font-size: 1.1rem; margin-top: 20px;" onclick="registrarBaixa()"><span class="material-icons-outlined">price_check</span> CONFIRMAR RECEBIMENTO</button>
        </div>

        <!-- ABA DOLLAR ($) -->
        <div id="form-emp" style="display: none;">
            <div class="form-group"><label>Acordo com Quem?</label><select id="emp-pessoa" class="form-input up-text" style="font-size: 1.2rem; color: var(--primary); border-color: var(--primary);"></select></div>
            <div class="form-group"><label>Descrição</label><input type="text" id="emp-desc" class="form-input" placeholder="Ex: Acordo em Dinheiro"></div>
            <div class="edicao-field-row">
                <div class="form-group"><label>Valor Total (R$)</label><input type="number" id="emp-val-total" class="form-input input-destaque-despesa" step="0.01" oninput="calcularParcelaEmpPorTotal()"></div>
                <div class="form-group"><label>Nº Parcelas</label><input type="number" id="emp-qtd-parc" class="form-input" value="4" style="font-size: 1.2rem; font-weight: 900;" oninput="calcularParcelaEmpPorTotal()"></div>
            </div>
            <div class="form-group"><label>Valor da Parcela (R$)</label><input type="number" id="emp-val-parc" class="form-input" step="0.01" oninput="atualizarExemploJuros()" style="font-size: 1.3rem; font-weight: 900; color: var(--danger);"></div>
            <div class="edicao-field-row">
                <div class="form-group" style="margin-bottom:0;"><label>Data Inicial</label><input type="date" id="emp-data" class="form-input" oninput="empDataMudou()"></div>
                <div class="form-group" style="margin-bottom:0;"><label>1º Vencimento (Mês)</label><input type="month" id="emp-data-ref" class="form-input" oninput="empRefManual = true; atualizarExemploJuros()"></div>
            </div>
            <div style="margin: 15px 0; border-top: 2px dashed var(--border); padding-top: 15px;">
                <label style="font-size: 0.8rem; font-weight: 900; color: var(--primary); text-transform: uppercase; text-align: center; display: block; margin-bottom: 8px;">⚙️ Regra de Atraso Sucessivo</label>
            </div>
            <div class="edicao-field-row">
                <div class="form-group"><label>Prazo sem juros (dias)</label><input type="number" id="emp-juros-dias" class="form-input" value="30" oninput="atualizarExemploJuros()"></div>
                <div class="form-group"><label>Depois, a cada (dias)</label><input type="number" id="emp-juros-ciclo" class="form-input" value="7" oninput="atualizarExemploJuros()"></div>
            </div>
            <div class="edicao-field-row">
                <div class="form-group"><label>Tipo de Acréscimo</label><select id="emp-juros-tipo" class="form-input up-text" onchange="atualizarExemploJuros()"><option value="val">VALOR FIXO (R$)</option><option value="perc">PORCENTAGEM (%)</option></select></div>
                <div class="form-group"><label>Acréscimo a cada período</label><input type="number" id="emp-juros-valor" class="form-input" step="0.01" placeholder="Ex: 40.00" oninput="atualizarExemploJuros()"></div>
            </div>
            <p class="helper" id="emp-juros-exemplo" style="margin-top:6px;"></p>
            <button class="btn btn-primary" style="padding: 16px; font-size: 1.1rem; margin-top: 15px;" onclick="registrarEmprestimo()"><span class="material-icons-outlined">done_all</span> REGISTRAR ACORDO</button>
        </div>
    </div>

    <!-- MODAL EDIÇÃO DIRETA -->
    <div class="modal" id="modal-cartao">
        <button class="modal-close-btn" onclick="fecharModais()"><span class="material-icons-outlined">close</span></button>
        <div class="modal-drag"></div>
        <h3 style="margin: 0 0 14px; color: var(--primary); font-size: 1.3rem; text-transform: uppercase; text-align: center; font-weight: 900;">EDITAR CARTÃO</h3>
        <input type="hidden" id="ec-nome-orig">
        <div class="form-group"><label>NOME</label><input type="text" id="ec-nome" class="form-input up-text"></div>
        <div style="display:flex; gap:8px; margin-bottom:10px;">
            <div class="form-group" style="flex:1; margin:0;"><label>FECHA (DIA)</label><input type="number" id="ec-fecha" class="form-input" min="1" max="31" inputmode="numeric" style="padding:10px;"></div>
            <div class="form-group" style="flex:1; margin:0;"><label>VENCE (DIA)</label><input type="number" id="ec-vence" class="form-input" min="1" max="31" inputmode="numeric" style="padding:10px;"></div>
            <div class="form-group" style="flex:1; margin:0;"><label>MELHOR DIA</label><input type="number" id="ec-melhor" class="form-input" min="1" max="31" inputmode="numeric" placeholder="auto" style="padding:10px;"></div>
        </div>
        <p class="helper">Melhor dia vazio = dia seguinte ao fechamento. Se o banco mudar as datas, é só editar aqui: os avisos sempre usam o valor atual.</p>
        <button class="btn btn-primary" onclick="salvarCartaoEditado()">SALVAR CARTÃO</button>
    </div>

    <div class="modal" id="modal-edicao">
        <button class="modal-close-btn" onclick="fecharModais()"><span class="material-icons-outlined">close</span></button>
        <div class="modal-drag"></div>
        <h3 style="margin: 0 0 20px; color: var(--primary); font-size: 1.3rem; border-bottom: 2px solid var(--border); padding-bottom: 15px; text-transform: uppercase; text-align: center; font-weight: 900;" id="edit-title">EDITAR LANÇAMENTO</h3>
        
        <input type="hidden" id="edit-id"><input type="hidden" id="edit-tipo">
        <div class="form-group" style="margin-bottom: 20px;"><label id="edit-label-desc">DESCRIÇÃO</label><input type="text" id="edit-desc" class="form-input" style="font-size: 1.1rem; text-transform: none;"></div>
        
        <div class="edicao-field-row" id="box-edit-parcelas" style="display:none; background: rgba(59,130,246,0.05); padding: 10px; border-radius: 10px; border: 1px dashed #3b82f6; margin-bottom: 20px;">
            <div class="form-group" style="margin-bottom:0;"><label style="color:#3b82f6;">Nº NESTE MÊS</label><input type="number" id="edit-parc-atual" class="form-input" style="font-size: 1.4rem; font-weight: 900; color: #3b82f6; border-color: #3b82f6;"></div>
            <div class="form-group" style="margin-bottom:0;"><label style="color:#3b82f6;">DE UM TOTAL DE</label><input type="number" id="edit-parc-total" class="form-input" style="font-size: 1.4rem; font-weight: 900; border-color: #3b82f6;"></div>
            <input type="hidden" id="edit-parc-original-key">
        </div>

        <div class="edicao-field-row">
            <div class="form-group" style="margin-bottom:0;"><label>VALOR (R$)</label><input type="number" id="edit-valor" class="form-input" step="0.01" style="font-size: 1.4rem; font-weight: 900; padding: 14px;"></div>
            <div class="form-group" style="margin-bottom:0;" id="box-edit-cat"><label>CATEGORIA</label><select id="edit-cat" class="form-input up-text" onchange="atualizarListaSubcat(this.value)"></select></div>
        </div>
        <div class="form-group" id="box-edit-subcat"><label>SUBCATEGORIA (opcional)</label><input type="text" id="edit-subcat" class="form-input" list="dl-subcategorias" placeholder="Ex.: Feira, Remédios, Uber" autocomplete="off"></div>

        <div class="edicao-field-row">
            <div class="form-group" style="margin-bottom:0;"><label>PESSOA</label><select id="edit-pessoa" class="form-input up-text" style="color: var(--primary); border-color: var(--primary);"></select></div>
            <div class="form-group" style="margin-bottom:0;" id="box-edit-cartao"><label>CARTÃO</label><select id="edit-cartao" class="form-input up-text"></select></div>
        </div>

        <div class="edicao-field-row">
            <div class="form-group" style="margin-bottom:0;"><label id="edit-label-data-real">DATA EXATA</label><input type="date" id="edit-data-real" class="form-input"></div>
            <div class="form-group" style="margin-bottom:0;" id="box-edit-fatura"><label>MÊS DE REFERÊNCIA</label><input type="month" id="edit-data-ref" class="form-input"></div>
        </div>

        <div class="form-group" id="box-edit-comprovante" style="margin-top: 20px; display: none;">
            <label>📸 COMPROVANTE</label>
            <img id="edit-preview-comp" class="img-preview" style="display:block; max-height: 250px; margin: 0 auto;">
        </div>

        <div id="box-edit-acordo" style="display:none; padding:10px; border:1px dashed var(--primary); border-radius:10px; margin-bottom:12px;">
            <div id="edit-acordo-status" style="font-size:0.78rem; line-height:1.4; margin-bottom:8px;"></div>
            <details id="edit-j-box" style="margin-bottom:10px;">
                <summary style="font-size:0.72rem; font-weight:700; color:var(--primary); cursor:pointer;">⚙️ Regras de juros deste acordo</summary>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px;">
                    <div class="form-group" style="margin-bottom:0;"><label>Prazo sem juros (dias)</label><input type="number" id="edit-j-dias" class="form-input" style="padding:9px;" min="0"></div>
                    <div class="form-group" style="margin-bottom:0;"><label>Depois, a cada (dias)</label><input type="number" id="edit-j-ciclo" class="form-input" style="padding:9px;" min="1"></div>
                    <div class="form-group" style="margin-bottom:0;"><label>Acréscimo a cada período</label><input type="number" id="edit-j-valor" class="form-input" style="padding:9px;" step="0.01" min="0"></div>
                    <div class="form-group" style="margin-bottom:0;"><label>Tipo</label><select id="edit-j-tipo" class="form-input up-text" style="padding:9px;"><option value="val">VALOR FIXO (R$)</option><option value="perc">PORCENTAGEM (%)</option></select></div>
                </div>
                <label style="display:flex; align-items:center; gap:6px; font-size:0.72rem; margin:8px 0;"><input type="checkbox" id="edit-j-todas" checked style="width:18px; height:18px; accent-color: var(--primary);"> Aplicar a todas as parcelas em aberto deste acordo</label>
                <button class="btn btn-outline" style="padding:10px;" onclick="salvarJurosAcordo()">SALVAR REGRAS DE JUROS</button>
                <p class="helper" style="margin-top:6px;">Prazo 0 = os juros começam logo depois do vencimento. Deixe o acréscimo vazio para tirar os juros.</p>
            </details>
            <div id="edit-acordo-linha-pagar" style="display:flex; gap:10px; align-items:flex-end; margin-bottom:8px;">
                <div class="form-group" style="margin-bottom:0; flex:1;"><label>PAGO EM</label><input type="date" id="edit-acordo-data" class="form-input" style="padding:9px;"></div>
                <label style="display:flex; align-items:center; gap:6px; font-size:0.72rem; flex:1;"><input type="checkbox" id="edit-acordo-recebimento" checked style="width:18px; height:18px; accent-color: var(--primary);"> Lançar o recebimento</label>
            </div>
            <button id="btn-acordo-pagar" class="btn btn-primary" style="padding:10px;" onclick="marcarAcordoPago()">✔ MARCAR ACORDO COMO PAGO</button>
            <button id="btn-acordo-desfazer" class="btn btn-outline" style="display:none; padding:10px;" onclick="desfazerAcordoPago()">DESFAZER PAGAMENTO</button>
        </div>
        <div style="display: flex; gap: 15px; margin-top: 25px;">
            <button class="btn btn-danger" style="flex: 1; padding: 16px;" onclick="excluirLançamentoModal()"><span class="material-icons-outlined">delete_forever</span> APAGAR</button>
            <button class="btn btn-primary" style="flex: 2; padding: 16px;" onclick="salvarEdicaoModal()"><span class="material-icons-outlined">save</span> SALVAR</button>
        </div>
    </div>

    <!-- PÁGINAS PRINCIPAIS -->
    <div class="app-container">
        <div class="page-header">
            <div class="brand-line" style="margin-bottom: 0;">
                <div class="brand-mark">GC</div>
                <span class="brand-name"><span class="brand-gest">Gest</span><span class="brand-card">Card</span> <span class="v-badge" id="v-badge"></span>
                    <span id="cloud-status-icon" class="material-icons-outlined cloud-status sem-nuvem" title="Nuvem não configurada" onclick="sincronizarManual(false, true)">cloud_off</span>
                </span>
            </div>
            <div class="header-profile"><span class="header-profile-label">Perfil:</span> <span id="header-user-name" class="header-profile-name">...</span></div>
            <h2 id="page-title">Visão Geral</h2>
            <p id="page-subtitle">Acompanhe quem deve e faturas abertas</p>
        </div>

        <!-- TELA 1: DASHBOARD -->
        <div id="tela-dashboard" class="tela" style="display: block;">
            <div class="gc-month-control" id="dash-month-control">
                <div class="gc-month-picker">
                    <button type="button" aria-label="Mês anterior" onclick="navegarMesFiltro('dash',-1)">‹</button>
                    <strong id="dash-month-label">—</strong>
                    <button type="button" aria-label="Próximo mês" onclick="navegarMesFiltro('dash',1)">›</button>
                </div>
                <button type="button" class="gc-period-toggle" onclick="abrirPeriodoFiltro('dash')">PERSONALIZAR PERÍODO</button>
                <select id="dash-filtro-global" class="form-input up-text" style="display:none" onchange="mudouFiltroDash()"></select>
            </div>
            <div id="dash-custom-dates" class="date-custom-grid" style="display:none;">
                <div><label>INÍCIO</label><input type="date" id="dash-dt-ini" onchange="atualizarSaldos()"></div>
                <div><label>FIM</label><input type="date" id="dash-dt-fim" onchange="atualizarSaldos()"></div>
            </div>
            <div class="metric-grid gc216-metrics">
                <div class="metric"><small>Lançado</small><strong id="metric-despesas">R$&nbsp;0,00</strong></div>
                <div class="metric" onclick="abrirRecebidos()" style="cursor:pointer;" title="Ver os recebimentos"><small>Recebido ▸</small><strong id="metric-pagamentos">R$&nbsp;0,00</strong></div>
                <div class="metric"><small>Diferença</small><strong id="metric-saldo" style="color: var(--danger);">R$&nbsp;0,00</strong></div>
            </div>
            
            <div class="card gc216-people-panel">
                <div class="dash-tabs">
                    <button class="dash-tab-btn active" id="btn-visao-pessoa" onclick="alternarVisaoDash('pessoa')">👤 POR PESSOA</button>
                    <button class="dash-tab-btn" id="btn-visao-cartao" onclick="alternarVisaoDash('cartao')">💳 POR CARTÃO</button>
                </div>
                <div id="lista-arvore-saldos"></div>
            </div>
        </div>

        <!-- TELA 2: CENTRAL DE INTELIGÊNCIA — módulo novo, somente leitura -->
        <div id="tela-analises" class="tela" style="display:none;">
            <section class="gc215-intelligence" id="gc215-intelligence" aria-label="Gestão em tempo real — Central de Inteligência">
                <div class="gc215-intel-head">
                    <div><span class="gc215-eyebrow">GESTÃO EM TEMPO REAL</span><h3>Seu dinheiro, em perspectiva</h3><p>Uma leitura dos lançamentos, ajustável pelos filtros.</p></div>
                    <div class="gc215-head-actions"><button type="button" class="gc215-visibility-btn" id="gc215-toggle" onclick="gc215AlternarVisibilidade()" aria-label="Ocultar gestão em tempo real" title="Ocultar gestão em tempo real"><span class="material-icons-outlined" aria-hidden="true">visibility_off</span></button><button type="button" class="gc215-open-analysis" onclick="gc215AbrirAnalise()" aria-label="Abrir análise financeira"><span class="material-icons-outlined">query_stats</span></button></div>
                </div>
                <div id="gc215-intel-content">
                  <div class="gc215-filters"><label>PERÍODO<select id="gc215-filter-period" onchange="gc215RenderInteligencia()"><option value="3">3 MESES</option><option value="6" selected>6 MESES</option><option value="12">12 MESES</option><option value="0">TODO O HISTÓRICO</option></select></label><label>CATEGORIA<select id="gc215-filter-category" multiple size="2" aria-label="Selecionar várias categorias" onchange="gc215RenderInteligencia()"><option value="TODAS">TODAS</option></select></label><label>PESSOA<select id="gc215-filter-person" multiple size="2" aria-label="Selecionar várias pessoas" onchange="gc215RenderInteligencia()"><option value="TODAS">TODAS</option></select></label></div>
                  <div class="gc215-chart-shell"><div class="gc215-chart-meta"><span>EVOLUÇÃO DAS COMPRAS</span><strong id="gc215-total-periodo">R$ 0,00</strong></div><div id="gc215-chart" class="gc215-chart" aria-live="polite"></div></div>
                  <div class="gc215-intel-bottom"><div><span class="gc215-mini-label">MAIOR CATEGORIA</span><strong id="gc215-top-category">Aguardando dados</strong><small id="gc215-top-category-value">—</small></div><div class="gc215-mini-separator"></div><div><span class="gc215-mini-label">MÉDIA MENSAL</span><strong id="gc215-average">R$ 0,00</strong><small>no período exibido</small></div></div>
                  <div id="gc215-insight-note" class="gc215-insight-note"><span class="material-icons-outlined">lightbulb</span><span>Os indicadores serão atualizados conforme seus lançamentos.</span></div>
                </div>
            </section>
            <section class="gc30-hero card">
                <div class="gc30-kicker">GESTCARD 3.0 TURBO · INTELIGÊNCIA FINANCEIRA</div>
                <h3>Entenda seus números. Decida melhor.</h3>
                <p>Leitura consolidada dos lançamentos e recebimentos existentes. Nenhum dado é gravado ou alterado aqui.</p>
                <div class="gc30-filter"><label for="gc30-periodo">PERÍODO DE ANÁLISE</label><select id="gc30-periodo" class="form-input" onchange="gc30RenderAnalises()"><option value="3">Últimos 3 meses</option><option value="6" selected>Últimos 6 meses</option><option value="12">Últimos 12 meses</option><option value="0">Todo o histórico</option></select></div>
            </section>
            <div class="gc30-kpis">
                <article class="gc30-kpi"><span>LANÇADO NO PERÍODO</span><strong id="gc30-lancado">R$ 0,00</strong><small id="gc30-lancado-sub">—</small></article>
                <article class="gc30-kpi"><span>RECEBIDO NO PERÍODO</span><strong id="gc30-recebido">R$ 0,00</strong><small id="gc30-recebido-sub">—</small></article>
                <article class="gc30-kpi"><span>SALDO EM ABERTO</span><strong id="gc30-aberto">R$ 0,00</strong><small>Saldo calculado pelo histórico completo</small></article>
                <article class="gc30-kpi"><span>ÍNDICE DE RECEBIMENTO</span><strong id="gc30-indice">0%</strong><small id="gc30-indice-sub">Recebido ÷ lançado</small></article>
            </div>
            <section class="card gc30-panel"><div class="gc30-panel-head"><div><span class="gc30-kicker">TENDÊNCIA</span><h3>Movimento mês a mês</h3></div><span class="gc30-chip">Lançamentos × recebimentos</span></div><div id="gc30-evolucao" class="gc30-bars"></div></section>
            <div class="gc30-two-col">
                <section class="card gc30-panel"><div class="gc30-panel-head"><div><span class="gc30-kicker">CONCENTRAÇÃO</span><h3>Onde está o maior volume</h3></div></div><div id="gc30-categorias" class="gc30-ranking"></div></section>
                <section class="card gc30-panel"><div class="gc30-panel-head"><div><span class="gc30-kicker">CARTEIRA</span><h3>Por pessoa</h3></div></div><div id="gc30-pessoas" class="gc30-ranking"></div></section>
            </div>
            <section class="card gc30-insights"><div class="gc30-panel-head"><div><span class="gc30-kicker">LEITURA AUTOMÁTICA</span><h3>O que merece sua atenção</h3></div><span class="material-icons-outlined">tips_and_updates</span></div><div id="gc30-insights-list"></div></section>
            <section class="gc30-shortcuts"><button class="btn btn-outline" onclick="mudarTela('extrato','Cobranças e Extrato')">Abrir extrato</button><button class="btn btn-outline" onclick="mudarTela('calendario','Calendário')">Ver calendário</button><button class="btn btn-outline" onclick="mudarTela('config','Ajuste')">Ferramentas e ajustes</button></section>
        </div>

        <!-- TELA 3: CALENDÁRIO -->
        <div id="tela-calendario" class="tela" style="display: none;">
            <div class="card">
                <div class="calendar-header">
                    <button class="cal-nav-btn" style="left:6px;" onclick="mudarMesCalendario(-1)"><span class="material-icons-outlined">chevron_left</span></button>
                    <div id="cal-mes-display" style="font-weight: 900; font-size: 1.1rem; color: var(--primary); text-transform: uppercase; cursor:pointer;" onclick="document.getElementById('cal-seletor-mes').showPicker()"></div>
                    <input type="month" id="cal-seletor-mes" style="display:none;" onchange="irParaMesCalendario()">
                    <button class="cal-nav-btn" style="right:6px;" onclick="mudarMesCalendario(1)"><span class="material-icons-outlined">chevron_right</span></button>
                </div>
                <div style="text-align:center; margin:-2px 0 8px;"><span onclick="irParaHoje()" style="font-size:0.7rem; font-weight:800; letter-spacing:.06em; color:var(--primary); border:1px solid var(--border); border-radius:12px; padding:4px 14px; cursor:pointer;">HOJE</span></div>
                <div class="form-group" style="margin-bottom: 10px;">
                    <select id="cal-filtro-pessoa" class="form-input up-text" style="padding: 10px; font-size:0.85rem;" onchange="renderizarCalendario()"></select>
                </div>
                <div id="cal-cartoes-chips" class="chip-container"></div>
                
                <div class="metric-grid" style="margin-bottom: 10px;">
                    <div class="metric"><small>Cobrado</small><strong id="cal-metric-cobrado" style="color:var(--danger)">R$ 0,00</strong></div>
                    <div class="metric"><small>Recebido</small><strong id="cal-metric-recebido" style="color:var(--success)">R$ 0,00</strong></div>
                    <div class="metric"><small>Saldo Mês</small><strong id="cal-metric-saldo">R$ 0,00</strong></div>
                </div>

                <div class="calendar-grid"><div class="cal-day-header">Dom</div><div class="cal-day-header">Seg</div><div class="cal-day-header">Ter</div><div class="cal-day-header">Qua</div><div class="cal-day-header">Qui</div><div class="cal-day-header">Sex</div><div class="cal-day-header">Sáb</div></div>
                <div class="calendar-grid" id="cal-grid-dias"></div>
            </div>
            <div id="cal-dia-detalhe" class="dia-detalhe">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 8px; border-bottom: 1px dashed var(--border); padding-bottom: 8px;"><h4 id="cal-dia-titulo" style="margin:0; font-size: 0.9rem; color:var(--primary); text-transform: uppercase; font-weight: 900;">Detalhes</h4><button class="btn-small" onclick="fecharDetalheDia()" style="border:none; background:transparent; padding: 0;"><span class="material-icons-outlined" style="font-size: 1.3rem;">close</span></button></div>
                <div id="cal-dia-lista"></div>
            </div>
            <div class="card" style="margin-top:8px;">
                <div id="cal-mes-titulo" style="font-size:0.7rem; font-weight:800; color:var(--primary); letter-spacing:.06em; text-transform:uppercase; margin-bottom:4px;">LANÇAMENTOS DO MÊS</div>
                <div id="cal-mes-lista"></div>
            </div>
        </div>

        <!-- TELA 3: EXTRATO -->
        <div id="tela-extrato" class="tela" style="display: none;">
            <div class="card" style="padding: 10px;">
                <div class="dash-tabs" style="margin-bottom: 8px;"><button class="dash-tab-btn active" id="ext-modo-tudo" onclick="mudarModoExtrato('tudo')">TUDO</button><button class="dash-tab-btn" id="ext-modo-compras" onclick="mudarModoExtrato('compras')">🛒 COMPRAS</button><button class="dash-tab-btn" id="ext-modo-receb" onclick="mudarModoExtrato('receb')">💰 RECEBIDOS</button></div>
                <div class="gc-month-control gc-month-control-extrato" id="extrato-month-control">
                    <div class="gc-month-picker">
                        <button type="button" aria-label="Mês anterior" onclick="navegarMesFiltro('extrato',-1)">‹</button>
                        <strong id="extrato-month-label">—</strong>
                        <button type="button" aria-label="Próximo mês" onclick="navegarMesFiltro('extrato',1)">›</button>
                    </div>
                    <button type="button" class="gc-period-toggle" onclick="abrirPeriodoFiltro('extrato')">PERSONALIZAR PERÍODO</button>
                    <select id="extrato-filtro-global" class="form-input up-text" style="display:none" onchange="mudouFiltroExtrato()"></select>
                </div>
                <div id="extrato-custom-dates" class="date-custom-grid" style="display:none;"><div><label>INÍCIO</label><input type="date" id="extrato-dt-ini" onchange="renderizarExtrato()"></div><div><label>FIM</label><input type="date" id="extrato-dt-fim" onchange="renderizarExtrato()"></div></div>
                <div class="form-group" style="margin-bottom: 8px;"><select id="extrato-pessoa" class="form-input up-text" style="padding:10px; color: var(--primary); border-color: var(--primary);" onchange="renderizarExtrato()"></select></div>
                <div class="form-group" style="margin-bottom: 8px;"><input type="search" id="extrato-busca" class="form-input" placeholder="🔍 Buscar descrição, pessoa, cartão ou valor..." oninput="renderizarExtrato()" style="padding:10px;"></div>
                <div id="ext-cartoes-chips" class="chip-container" style="margin-bottom: 4px;"></div>
            </div>
            <div id="extrato-barra-sel" class="gc323-extrato-barra" style="display:flex; flex-direction:column; align-items:stretch; margin-bottom:10px; border:1px solid var(--border); padding:10px; border-radius:10px; background:var(--surface);">
                <div class="gc323-extrato-resumo">
                    <div class="gc323-extrato-total"><strong id="contagem-selecionados">0 itens</strong><span id="total-selecionados">R$ 0,00</span></div>
                    <button class="btn-outline gc323-selecionar" onclick="selecionarTodasExtrato()">SELECIONAR TUDO</button>
                </div>
                <div class="gc323-extrato-acoes">
                    <button class="btn-success" onclick="enviarZapSelecionados()"><span class="material-icons-outlined">send</span><span>WHATSAPP</span></button>
                    <button class="btn-outline" onclick="gerarTicketSelecionados()"><span class="material-icons-outlined">receipt</span><span>TICKET</span></button>
                    <button class="btn btn-primary" onclick="gc32GerarFaturaA4()"><span class="material-icons-outlined">picture_as_pdf</span><span>FATURA A4</span></button>
                </div>
            </div>
            <div id="lista-transacoes-container"></div>
        </div>

        <!-- TELA 4: MENU AJUSTE (cada seção abre e fecha ao tocar) -->
        <div id="tela-config" class="tela" style="display: none;">
            <!-- GestCard 1.5: integridade, auditoria e histórico -->
            <div class="section-label">🛡️ Gestão e integridade</div>
            <div class="card acc-card open" id="gc15-auditoria-card">
                <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">fact_check</span><span class="acc-title">Central de Auditoria</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
                <div class="acc-body">
                    <p class="helper">Analisa lançamentos e recebimentos em busca de possíveis duplicidades, campos ausentes e inconsistências. A análise é somente leitura: nenhum dado será corrigido ou apagado automaticamente.</p>
                    <button class="btn btn-primary" style="padding:10px;" onclick="gc15ExecutarAuditoria()"><span class="material-icons-outlined">search</span> ANALISAR MEUS DADOS</button>
                    <div id="gc15-audit-resumo" class="helper" style="margin-top:10px;">Execute uma análise para conferir seus dados.</div>
                    <div id="gc15-audit-lista"></div>
                </div>
            </div>
            <div class="section-label gc211-group-label">SEGURANÇA E HISTÓRICO</div><div class="card acc-card" id="gc15-historico-card">
                <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">history</span><span class="acc-title">Histórico de Alterações</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
                <div class="acc-body">
                    <p class="helper">Registra alterações identificáveis em compras e recebimentos realizadas neste aparelho, com usuário, data e resumo. O histórico é local e não substitui o backup.</p>
                    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><select id="gc15-hist-filtro" class="form-input" style="flex:1;min-width:130px;" onchange="gc15RenderHistorico()"><option value="todos">Todas as operações</option><option value="criado">Inclusões</option><option value="alterado">Alterações</option><option value="removido">Remoções</option></select><button class="btn btn-outline" style="padding:9px;" onclick="gc15ExportarHistorico()">EXPORTAR</button></div>
                    <div id="gc15-hist-lista" style="margin-top:10px;"></div>
                </div>
            </div>
            <div class="card" style="padding:12px;"><strong>Proteção de acesso</strong><p class="helper" style="margin:6px 0 0;">O GestCard mantém a autenticação e as permissões já existentes. A versão 1.5 adiciona limitação temporária de tentativas incorretas neste aparelho. A proteção não substitui PIN forte, HTTPS e as regras de acesso da nuvem.</p></div>
            <div class="section-label">🚀 GestCard 2.0 — Gestão avançada</div>
            <div class="card acc-card open" id="gc20-painel-card">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">insights</span><span class="acc-title">Painel financeiro 2.0</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
                  <div><label>MÊS DE REFERÊNCIA</label><input type="month" id="gc20-mes" class="form-input" onchange="gc20RenderTudo()"></div>
                  <div style="display:flex;align-items:end;"><button class="btn btn-primary" style="width:100%;padding:10px;" onclick="gc20RenderTudo()">ATUALIZAR</button></div>
                </div>
                <div id="gc20-resumo" class="metric-grid"></div>
                <div id="gc20-comparativo" style="margin-top:12px;"></div>
                <div id="gc20-alertas" style="margin-top:12px;"></div>
              </div>
            </div>
            <div class="section-label gc211-group-label">GESTÃO FINANCEIRA</div><div class="card acc-card" id="gc20-fechamento-card">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">event_available</span><span class="acc-title">Fechamento mensal</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body"><p class="helper">Gera uma fotografia dos totais do mês. O fechamento não bloqueia nem altera lançamentos antigos; mudanças posteriores serão sinalizadas como divergência e exigirão conferência.</p>
                <div id="gc20-fechamento-resumo" class="helper"></div><button class="btn btn-primary" style="padding:10px;" onclick="gc20FecharMes()">FECHAR MÊS SELECIONADO</button><div id="gc20-fechamentos-lista" style="margin-top:10px;"></div>
              </div>
            </div>
            <div class="card acc-card" id="gc20-inadimplencia-card">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">warning_amber</span><span class="acc-title">Parcelas com vencimento ultrapassado</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body"><p class="helper">Estimativa baseada no mês de referência e vencimento configurado do cartão. Confira pagamentos e acordos antes de tratar o resultado como saldo devedor individual.</p><div id="gc20-inadimplencia"></div></div>
            </div>
            <div class="card acc-card" id="gc20-lixeira-card">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">delete_sweep</span><span class="acc-title">Lixeira inteligente</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body"><p class="helper">Exclusões feitas a partir da versão 2.0 podem ser recuperadas. Itens antigos já excluídos não podem ser reconstruídos por esta lixeira.</p><div id="gc20-lixeira-lista"></div></div>
            </div>
            <div class="section-label gc211-group-label">RELATÓRIOS E CONTROLE</div><div class="card acc-card" id="gc20-relatorios-card">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">description</span><span class="acc-title">Relatórios e exportações</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body"><p class="helper">Exporte compras, recebimentos e resumo financeiro em CSV compatível com Excel. O backup JSON continua sendo a cópia completa para restauração.</p><button class="btn btn-outline" style="padding:10px;margin-bottom:8px;" onclick="gc20ExportarRelatorio('mes')">EXPORTAR MÊS SELECIONADO (CSV)</button><button class="btn btn-outline" style="padding:10px;margin-top:8px;" onclick="gc20ExportarRelatorio('completo')">EXPORTAR HISTÓRICO COMPLETO (CSV)</button><button class="btn btn-outline" style="padding:10px;margin-top:8px;" onclick="gc20ExportarXlsx()">GERAR EXCEL (.XLSX)</button><button class="btn btn-outline" style="padding:10px;margin-top:8px;" onclick="gc20ExportarPdf()">GERAR RELATÓRIO PDF</button></div>
            </div>
            <div class="section-label gc211-group-label">ADMINISTRAÇÃO</div><div class="card acc-card" id="gc20-permissoes-card">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">admin_panel_settings</span><span class="acc-title">Permissões locais por usuário</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body"><p class="helper">Configuração local por aparelho. É uma camada de conveniência na interface, não substitui validação de permissões no Google Apps Script.</p><div id="gc20-permissoes"></div></div>
            </div>
            <div class="card acc-card" id="gc20-emergencia-card">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">health_and_safety</span><span class="acc-title">Central de recuperação e diagnóstico</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body"><p class="helper">Verifica estrutura local, contagem de registros, armazenamento, conexão e versão. Não altera dados.</p><button class="btn btn-primary" style="padding:10px;" onclick="gc20Diagnosticar()">EXECUTAR DIAGNÓSTICO</button><button class="btn btn-outline" style="padding:10px;margin:8px 0;" onclick="exportarBackup(false)">BAIXAR BACKUP DE SEGURANÇA</button><div id="gc20-diagnostico" class="helper"></div></div>
            </div>
            <div class="section-label">🛡️ Segurança, dados e manutenção</div>
            <div class="section-label">👤 Meu perfil</div>
            <div class="card acc-card open">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">person</span><span class="acc-title">Meu perfil e acesso</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;"><span class="helper" style="margin:0;">Seus dados (pessoas, cartões e lançamentos) são só seus.</span><button class="btn-small" style="color:var(--text-light); white-space:nowrap; padding:5px 9px; font-size:0.72rem;" onclick="fazerLogout()"><span class="material-icons-outlined" style="font-size:0.95rem; vertical-align:middle;">logout</span> Desconectar</button></div><button class="btn btn-outline" style="color:var(--success); border-color:var(--success);" onclick="baixarExcelUsuario()"><span class="material-icons-outlined">table_view</span> BAIXAR MEU EXCEL (CSV)</button></div>
</div>
<div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">password</span><span class="acc-title">Meu PIN e e-mail</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">O e-mail serve para recuperar o PIN: se você esquecer, o novo PIN chega por e-mail.</p>
                <div class="form-group"><label>PIN ATUAL</label><input type="password" id="pf-pin-atual" class="form-input" inputmode="numeric" maxlength="4" placeholder="4 dígitos"></div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;"><input type="password" id="pf-pin-novo" class="form-input" inputmode="numeric" maxlength="4" placeholder="NOVO PIN"><input type="password" id="pf-pin-conf" class="form-input" inputmode="numeric" maxlength="4" placeholder="REPITA"></div>
                <button class="btn btn-primary" style="padding:10px;" onclick="trocarMeuPin()">TROCAR PIN</button>
                <div class="form-group" style="margin-top:12px;"><label>E-MAIL PARA RECUPERAR O PIN</label><input type="email" id="pf-email" class="form-input" placeholder="voce@email.com" autocomplete="email"></div>
                <button class="btn btn-outline" style="padding:10px;" onclick="salvarMeuEmail()">SALVAR E-MAIL</button></div>
</div>
                        <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">notifications</span><span class="acc-title">Avisos (push)</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><label class="aj-linha"><span><strong>Ativar avisos</strong><br><span id="aj-permissao" style="font-size:0.7rem; color:var(--text-light);"></span></span><input type="checkbox" id="aj-ativo"></label>
                <button class="btn btn-outline" style="margin:8px 0 4px; padding:8px;" onclick="pedirPermissaoAvisos()">PERMITIR NOTIFICAÇÕES DO CELULAR</button>
                <p class="helper">Com o app aberto o aviso aparece na tela; aberto em segundo plano vira notificação do celular (precisa permitir). Com o app fechado não chega aviso.</p>
                <div class="section-label">📝 Compras do dia</div>
                <label class="aj-linha"><span>Lembrar de lançar as compras</span><input type="checkbox" id="aj-compras"></label>
                <div class="aj-linha" style="cursor:default;"><span>Horário</span><input type="time" id="aj-compras-hora" class="form-input aj-hora"></div>
                <label class="aj-linha"><span>Só avisar se ainda não lancei hoje</span><input type="checkbox" id="aj-so-nao-lancou"></label>
                <div class="section-label">💳 Cartões</div>
                <label class="aj-linha"><span>Avisar vencimento e melhor dia de compra</span><input type="checkbox" id="aj-cartoes"></label>
                <div class="aj-linha" style="cursor:default;"><span>Horário dos avisos de cartões e acordos</span><input type="time" id="aj-cartoes-hora" class="form-input aj-hora"></div>
                <div class="aj-linha" style="cursor:default;"><span>Avisar o vencimento quantos dias antes?</span><input type="number" id="aj-dias-antes" class="form-input aj-hora" min="0" max="15" inputmode="numeric" style="width:70px !important;"></div>
                <label class="aj-linha"><span>Avisar a virada do cartão e o melhor dia de compra</span><input type="checkbox" id="aj-melhor"></label>
                <label class="aj-linha"><span>Avisar o vencimento dos acordos ($)</span><input type="checkbox" id="aj-acordos"></label>
                <p class="helper" style="margin:6px 0 2px;"><strong>Cartões que acompanho</strong></p>
                <div id="aj-lista-cartoes"></div>
                <button class="btn btn-primary" style="margin-top:10px;" onclick="salvarAjuste()">SALVAR AVISOS</button>
                <button class="btn btn-outline" style="margin-top:6px; padding:8px;" onclick="testarAvisos()">TESTAR AGORA</button></div>
</div>
            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">lock</span><span class="acc-title">Bloqueio do app</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">Fica logado, mas o app pede o seu PIN quando você volta depois de um tempo fora.</p>
                <div class="aj-linha" style="cursor:default;"><span>Bloquear</span><select id="aj-bloqueio" class="form-input aj-hora" style="width:auto !important;"><option value="nunca">Nunca</option><option value="0">Sempre que sair do app</option><option value="1">Após 1 minuto fora</option><option value="5">Após 5 minutos fora</option><option value="15">Após 15 minutos fora</option><option value="60">Após 1 hora fora</option></select></div>
                <button class="btn btn-primary" style="margin-top:10px;" onclick="salvarAjuste()">SALVAR BLOQUEIO</button>
                <button class="btn btn-outline" style="margin-top:6px; padding:8px;" onclick="mostrarBloqueio()">BLOQUEAR AGORA</button></div>
</div>

            <div class="section-label">📒 Meus cadastros</div>
            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">people</span><span class="acc-title">Pessoas (Nomes)</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body">
                <p class="helper">Nomes das pessoas com quem você divide contas ou empresta o cartão.</p>
                <div style="display: flex; gap: 8px; margin-bottom: 10px;">
                    <div style="display:flex; flex:1; gap:4px;"><input type="text" id="nova-pessoa-simples" class="form-input up-text" placeholder="Nome (Ex: JOÃO)" style="margin-bottom:0; padding:10px;"><button class="btn-small" onclick="inserirEmoji(this, 'nova-pessoa-simples')">😀</button></div>
                    <button class="btn btn-primary" style="width: auto; padding: 0 12px;" onclick="addPessoaSimples()">SALVAR</button>
                </div>
                <div id="lista-edit-pessoas-simples"></div>
            </div>
</div>
            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">credit_card</span><span class="acc-title">Cartões</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body">
                <div class="form-group"><div style="display:flex; gap:4px; flex:1;"><input type="text" id="novo-cartao-nome" class="form-input up-text" placeholder="Nome (Ex: NUBANK)" style="padding:10px;"><button class="btn-small" onclick="inserirEmoji(this, 'novo-cartao-nome')">😀</button></div></div>
                <div style="display: flex; gap: 8px; margin-bottom: 10px;">
                    <div class="form-group" style="flex:1; margin:0;"><label>FECHA (DIA)</label><input type="number" id="novo-cartao-fecha" class="form-input" placeholder="25" style="padding:10px;"></div>
                    <div class="form-group" style="flex:1; margin:0;"><label>VENCE (DIA)</label><input type="number" id="novo-cartao-vence" class="form-input" placeholder="05" style="padding:10px;"></div>
                    <div class="form-group" style="flex:1; margin:0;"><label>MELHOR DIA</label><input type="number" id="novo-cartao-melhor" class="form-input" placeholder="auto" style="padding:10px;"></div>
                </div>
                <p class="helper">Melhor dia vazio = dia seguinte ao fechamento. Todas as datas podem ser editadas depois no lápis de cada cartão.</p>
                <button class="btn btn-outline" style="margin-bottom: 10px; padding:10px;" onclick="addCartao()">ADICIONAR CARTÃO</button>
                <div id="lista-edit-cartoes"></div>
            </div>
</div>
            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">category</span><span class="acc-title">Categorias</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body">
                <div style="display: flex; gap: 8px; margin-bottom: 10px;">
                    <div style="display:flex; flex:1; gap:4px;"><input type="text" id="nova-categoria" class="form-input up-text" placeholder="Ex: 🛍 ALIMENTAÇÃO" style="margin-bottom:0; padding:10px;"><button class="btn-small" onclick="inserirEmoji(this, 'nova-categoria')">😀</button></div>
                    <button class="btn btn-primary" style="width: auto; padding: 0 12px;" onclick="addCategoria()">SALVAR</button>
                </div>
                <div id="lista-edit-categorias"></div>
            </div>
</div>

            <div class="section-label">🛠 Ferramentas</div>
            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">layers</span><span class="acc-title">Gestão de Assinaturas e Parcelas</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body">
                    <div class="form-group"><label>PESSOA:</label><select id="parc-pessoa" class="form-input up-text" style="padding:10px;" onchange="renderizarListaParcelamentos()"></select></div>
                    <div id="lista-parcelamentos-container" style="margin: 12px 0;"><p style="color:var(--text-light); font-size:0.85rem; text-align:center;">Nenhum registro em andamento encontrado.</p></div>
                </div>
</div>
            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">move_up</span><span class="acc-title">Repassar Dívida (Mover Contas)</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                        <div class="form-group" style="margin:0;"><label>TIRAR DE:</label><select id="transf-de" class="form-input up-text" style="padding:10px;" onchange="renderizarListaTransferencia()"></select></div>
                        <div class="form-group" style="margin:0;"><label>PASSAR PARA:</label><select id="transf-para" class="form-input up-text" style="padding:10px;"></select></div>
                    </div>
                    <div id="lista-transferencia-container" style="margin: 10px 0;"></div>
                    <button class="btn btn-outline" style="border-color: var(--danger); color: var(--danger); padding:10px;" onclick="executarTransferenciaInterativa()">Repassar Marcadas</button>
                </div>
</div>
            

            <div class="section-label">☁️ Nuvem e backup</div>
            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">cloud_sync</span><span class="acc-title">Nuvem e backup</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">A nuvem é única e fica com o administrador. Aqui você envia e baixa só a SUA aba, quando quiser.</p>
<div class="section-label">💾 Backup completo no Google Drive</div>
<p class="helper" id="status-backup"></p>
<div class="aj-linha" style="cursor:default;"><span>Backup automático a cada</span><select id="bkp-horas" class="form-input aj-hora" style="width:auto !important;" onchange="salvarBackupHoras()"><option value="6">6 horas</option><option value="12">12 horas</option><option value="24">24 horas</option><option value="0">Desligado</option></select></div>
<button class="btn btn-outline" style="margin:8px 0; padding:10px;" onclick="fazerBackupAgora(true)"><span class="material-icons-outlined">backup</span> FAZER BACKUP AGORA NO DRIVE</button>
<div class="section-label">🛡️ Meus dados: celular, PC e nuvem</div>
<p class="helper" id="status-dados"></p><p class="helper" id="resultado-conferencia" style="font-weight:700;"></p>
<button class="btn btn-primary" style="margin-bottom:8px; padding:10px;" onclick="sincronizarManual(true, true)"><span class="material-icons-outlined">sync</span> SINCRONIZAR AGORA</button>
<button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="conferirNuvem()"><span class="material-icons-outlined">fact_check</span> CONFERIR: ESTE APARELHO × NUVEM</button>
<div class="section-label">🗂️ Backups no Drive (restaurar)</div>
<div id="lista-backups-drive" class="helper"></div>
<button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="carregarBackupsDrive()"><span class="material-icons-outlined">history</span> VER BACKUPS DO DRIVE</button>
<button class="btn btn-outline" style="margin-bottom:8px; padding:10px; color:var(--danger); border-color:var(--danger);" onclick="baixarSubstituindo()">SUBSTITUIR ESTE APARELHO PELA NUVEM</button><hr style="border:1px solid var(--border); margin:10px 0;"><button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="exportarBackup(false)"><span class="material-icons-outlined">download</span> Baixar Backup JSON (meus dados)</button><button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="document.getElementById('import-file').click()"><span class="material-icons-outlined">file_upload</span> Importar backup ou planilha (.xlsx)</button><input type="file" id="import-file" accept=".json,.xlsx,.xls" onchange="importarBackup(event)" style="display:none;"></div>
</div>

            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">history</span><span class="acc-title">Versões dos dados (restaurar)</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">O app guarda pontos de restauração dos SEUS dados: um por dia, um a cada hora de uso e um antes de importar, restaurar ou baixar da nuvem. Toque em RESTAURAR para voltar a um deles.</p>
                <button class="btn btn-outline" style="padding:8px; margin-bottom:6px;" onclick="criarPontoManual()">CRIAR PONTO DE RESTAURAÇÃO AGORA</button>
                <div id="lista-snapshots"></div></div>
</div>
            <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">system_update</span><span class="acc-title">Versão do app</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">O app confere sozinho se há versão nova e se atualiza em segundo plano, sem você precisar sair dele.</p>
                <div class="aj-linha" style="cursor:default;"><span>Versão instalada</span><strong id="ver-instalada"></strong></div>
                <div class="aj-linha" style="cursor:default;"><span>Última verificação</span><span id="ver-ultima">—</span></div>
                <div id="ver-notas" class="helper" style="margin-top:6px;"></div>
                <button class="btn btn-outline" style="padding:8px; margin-top:6px;" onclick="verificarAtualizacao(true)">VERIFICAR ATUALIZAÇÃO AGORA</button></div>
</div>
            <div class="section-label gc211-group-label">PERSONALIZAÇÃO E COMPARTILHAMENTO</div><div class="card acc-card" id="gc210-ticket-pix-card" style="border-color:var(--border);">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">payments</span><span class="acc-title">Mensagem do compartilhamento e chave Pix</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body"><p class="helper">Escreva a mensagem que acompanhará a imagem PNG ao compartilhar (por exemplo, sua chave Pix). Fica salva somente neste aparelho/navegador.</p>
                <textarea id="gc210-ticket-pix-text" class="form-input" rows="4" oninput="gc210SalvarPixSilencioso()" placeholder="Pagamento via Pix\nChave Pix: ...\nObrigado pela preferência!" style="resize:vertical"></textarea>
                <button class="btn-primary" style="padding:8px;margin-top:8px" onclick="gc210SalvarPixTexto()">SALVAR TEXTO LOCAL</button><button class="btn-outline" style="padding:8px;margin:8px 0 0" onclick="gc210LimparPixTexto()">LIMPAR</button>
              </div></div>
            <div class="section-label gc211-group-label">INTELIGÊNCIA FINANCEIRA</div><div class="card acc-card" id="gc209-analise-card" style="border-color:var(--border);">
              <div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">query_stats</span><span class="acc-title">Análise e estratégias financeiras</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
              <div class="acc-body"><p class="helper">Visão consolidada para identificar concentração de gastos e tendências. Os insights são calculados somente a partir dos registros existentes.</p>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px"><label style="font-size:.75rem">Período:</label><select id="gc209-analise-periodo" class="form-input" style="flex:1" onchange="gc209RenderAnalise()"><option value="3">3 meses</option><option value="6" selected>6 meses</option><option value="12">12 meses</option></select><button class="btn-outline" style="padding:8px" onclick="gc209RenderAnalise()">ATUALIZAR</button></div>
                <div id="gc209-analise-content"></div></div></div>
                        <!-- ADMINISTRAÇÃO: só o que mexe com os usuários do sistema -->
            <div id="admin-panel" style="display: none;">
                <div class="section-label" style="color: var(--danger);">🔑 Administração</div>
                <div class="card acc-card">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">build</span><span class="acc-title">Correção Direta (Lado A -> B)</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body">
                    <div class="box-correcao">
                        <div class="box-title" style="color: var(--danger);">LADO 1: Onde está o erro?</div>
                        <div class="form-group"><label>SE A PESSOA FOR:</label><select id="corr-orig-pessoa" class="form-input up-text" style="padding:10px;"></select></div>
                        <div class="form-group" style="margin-bottom:0;"><label>E O CARTÃO FOR:</label><select id="corr-orig-cartao" class="form-input up-text" style="padding:10px;"></select></div>
                    </div>
                    <div class="box-correcao" style="border-color: var(--success);">
                        <div class="box-title" style="color: var(--success);">LADO 2: Para onde deve ir?</div>
                        <div class="form-group"><label>MUDAR A PESSOA PARA:</label><select id="corr-dest-pessoa" class="form-input up-text" style="padding:10px;"></select></div>
                        <div class="form-group" style="margin-bottom:0;"><label>MUDAR O CARTÃO PARA:</label><select id="corr-dest-cartao" class="form-input up-text" style="padding:10px;"></select></div>
                    </div>
                    <button class="btn btn-danger" style="padding:10px;" onclick="executarCorrecaoLadoALado()">APLICAR CORREÇÃO</button>
                </div>
</div>
                <div class="card acc-card" id="card-limpeza" style="border-color: var(--danger);">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">delete_sweep</span><span class="acc-title">Limpar dados antigos</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">Apaga os lançamentos e recebimentos do SEU banco desde o começo até o mês escolhido (inclusive). Antes de apagar, o app baixa uma cópia de segurança e guarda um ponto de restauração. Acordos em aberto (de set/26 em diante) nunca são apagados.</p>
<div style="display:grid; grid-template-columns: 2fr 1fr; gap:8px; margin-bottom:8px;"><select id="purge-mes" class="form-input"><option value="01">Janeiro</option><option value="02">Fevereiro</option><option value="03">Março</option><option value="04">Abril</option><option value="05">Maio</option><option value="06">Junho</option><option value="07">Julho</option><option value="08">Agosto</option><option value="09">Setembro</option><option value="10">Outubro</option><option value="11">Novembro</option><option value="12">Dezembro</option></select><input type="number" id="purge-ano" class="form-input" value="2026" inputmode="numeric"></div>
<label class="aj-linha"><span>Manter o saldo que cada pessoa ainda deve (cria "Saldo anterior" no mês seguinte)</span><input type="checkbox" id="purge-saldo" checked></label>
<button class="btn btn-outline" style="margin:8px 0; padding:10px;" onclick="previaLimpeza()">VER O QUE SERIA APAGADO</button>
<p class="helper" id="purge-previa"></p>
<button class="btn btn-danger" style="padding:10px;" onclick="executarLimpeza()">APAGAR DADOS ANTIGOS</button></div>
</div>
                <div class="card acc-card" id="card-cadastro-central" style="border-color: var(--danger);">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">groups</span><span class="acc-title">Cadastro central de usuários</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">Os usuários e PINs ficam na nuvem: cada pessoa entra em QUALQUER celular com o nome e o PIN que você criou, e só vê os dados dela. Usuário comum nunca é administrador. Na primeira vez: no Google, rode a função "definirAdministrador" (cria você como administrador) e depois toque em REGISTRAR para enviar os usuários que já existem neste aparelho.</p>
<p class="helper" id="status-cadastro-central"></p>
<button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="registrarNoCadastroCentral()"><span class="material-icons-outlined">cloud_upload</span> REGISTRAR NO CADASTRO CENTRAL</button><button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="adminBackupTodosAgora()"><span class="material-icons-outlined">backup</span> BACKUP DE TODOS OS USUÁRIOS AGORA</button></div>
</div>
                <div class="card acc-card" style="border-color: var(--danger);">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">manage_accounts</span><span class="acc-title">Acessos ao sistema (usuários)</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">Quem usa o sistema. Cada usuário tem os próprios cartões, pessoas e lançamentos, e entra com nome e PIN em qualquer celular.</p>
                    <div class="form-group"><label>NOME DO USUÁRIO:</label><input type="text" id="adm-novo-user-nome" class="form-input up-text" placeholder="Ex: MARIA" style="padding:10px;"></div>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin-bottom:10px;">
                        <input type="number" id="adm-novo-user-pin" class="form-input" placeholder="PIN (4 dig)" maxlength="4">
                        <select id="adm-novo-user-perfil" class="form-input up-text"><option value="user">USUÁRIO COMUM</option><option value="admin">ADMINISTRADOR</option></select>
                    </div>
                    <button class="btn btn-danger" style="padding:10px; margin-bottom: 10px;" onclick="adminCriarUsuario()">CRIAR/ATUALIZAR ACESSO</button>
                    <div id="admin-lista-usuarios"></div></div>
</div>
                <div class="card acc-card" style="border-color: var(--danger);">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">cloud_sync</span><span class="acc-title">Nuvem do app (URL única)</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><p class="helper">Uma só URL para o app inteiro: o Google guarda cada usuário em uma aba da planilha. Cole a URL aqui (vale neste aparelho) e toque em BAIXAR config.json. Suba esse arquivo UMA vez na mesma pasta do index.html: daí todos os aparelhos usam a URL, e as próximas versões do app nunca precisam dela de novo.</p><input type="url" id="drive-webhook" class="form-input" style="font-size: 0.8rem; text-transform: none; padding:10px; border-color: rgba(239, 68, 68, 0.5); margin-bottom:10px;" placeholder="URL do script do Google (única do app)" onchange="salvarWebhook()"><button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="baixarConfigNuvem()"><span class="material-icons-outlined">download</span> BAIXAR config.json</button><p class="helper" id="status-config-nuvem" style="margin:0;"></p></div>
</div>
                <div class="card acc-card" style="border-color: var(--danger);">
<div class="acc-head" onclick="toggleAcc(this)"><span class="material-icons-outlined">shield</span><span class="acc-title">Backup geral e reinício</span><span class="material-icons-outlined acc-chev">expand_more</span></div>
<div class="acc-body"><button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="exportarBackupGeral()"><span class="material-icons-outlined">download</span> Baixar backup GERAL (todos os usuários)</button><button class="btn btn-outline" style="margin-bottom:8px; padding:10px;" onclick="document.getElementById('import-geral').click()"><span class="material-icons-outlined">upload_file</span> Restaurar backup GERAL (arquivo)</button><input type="file" id="import-geral" accept=".json" onchange="importarBackup(event)" style="display:none;"><button class="btn btn-danger" style="padding:10px;" onclick="adminZerarTudo()">ZERAR BASE COMPLETA</button></div>
</div>
            </div>
        </div>
    </div>
</div>

<script>
    const APP_VERSION = '3.2.18'; // versão do aplicativo — manter igual a version.json
    // (Opcional) URL da nuvem direto no código. O normal é usar o config.json (veja o LEIA-ME): ele é enviado uma vez e as novas versões do app não o substituem.
    const URL_NUVEM_APP = '';
    // ===== Troca de nome (ControlCard -> GestCard): copia o que o navegador já guarda para os nomes novos e apaga os antigos. Os DADOS não mudam =====
    (function migrarNomeAntigo() {
        try {
            Object.keys(localStorage).forEach(k => {
                const novo = k.indexOf('cc_') === 0 ? 'gc_' + k.substring(3) : (k.indexOf('ControlCard') >= 0 ? k.split('ControlCard').join('GestCard') : null);
                if (!novo || novo === k || localStorage.getItem(novo) !== null) return;
                const v = localStorage.getItem(k); if (v === null) return;
                localStorage.removeItem(k); try { localStorage.setItem(novo, v); } catch (e) { localStorage.setItem(k, v); } // se não couber, volta como estava
            });
        } catch (e) {}
    })();
    // se, por falta de espaço, o banco principal não pôde ser copiado, continua usando o nome antigo (nada se perde)
    const DB_NOME = (localStorage.getItem('GestCard_Multi_DB') === null && localStorage.getItem('ControlCard_Multi_DB') !== null) ? 'ControlCard_Multi_DB' : 'GestCard_Multi_DB';
    
    // Core de Temas
    const TEMAS = [
        { id: 'midnight', nome: 'Meia-noite', tom: 'escuro' }, { id: 'nubank', nome: 'Nubank', tom: 'claro' }, { id: 'dracula', nome: 'Drácula', tom: 'escuro' }, { id: 'ocean', nome: 'Oceano', tom: 'claro' },
        { id: 'ambar', nome: 'Âmbar', tom: 'escuro' }, { id: 'floresta', nome: 'Floresta', tom: 'escuro' }, { id: 'ameixa', nome: 'Ameixa', tom: 'escuro' }, { id: 'cobre', nome: 'Cobre', tom: 'escuro' },
        { id: 'neon', nome: 'Neon', tom: 'escuro' }, { id: 'lagoa', nome: 'Lagoa', tom: 'escuro' }, { id: 'menta', nome: 'Menta', tom: 'claro' }, { id: 'algodao', nome: 'Algodão-doce', tom: 'claro' },
        { id: 'areia', nome: 'Areia', tom: 'claro' }, { id: 'lavanda', nome: 'Lavanda', tom: 'claro' }, { id: 'papel', nome: 'Papel', tom: 'claro' },
        { id: 'grafite', nome: 'Grafite', tom: 'escuro' }, { id: 'vinho', nome: 'Vinho', tom: 'escuro' }, { id: 'petroleo', nome: 'Petróleo', tom: 'escuro' }, { id: 'solar', nome: 'Solar', tom: 'claro' }, { id: 'sakura', nome: 'Sakura', tom: 'claro' }
    ];
    const temas = TEMAS.map(t => t.id);
    let temaAtual = localStorage.getItem('gc_tema'); if (!temas.includes(temaAtual)) temaAtual = 'midnight';
    function aplicarTema(id) {
        const t = TEMAS.find(x => x.id === id) || TEMAS[0]; temaAtual = t.id;
        document.documentElement.setAttribute('data-theme', t.id); document.documentElement.setAttribute('data-tone', t.tom);
        try { localStorage.setItem('gc_tema', t.id); } catch (e) {}
        atualizarCorBarras();
        return t;
    }
    // As barras de cima (status) e de baixo (navegação) do Android usam a cor do tema; no iPhone a cor é do sistema
    function atualizarCorBarras() {
        try { const cor = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); if (!cor) return;
            let m = document.querySelector('meta[name="theme-color"]'); if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'theme-color'); document.head.appendChild(m); } m.setAttribute('content', cor); } catch (e) {}
    }
    aplicarTema(temaAtual);

    function mudarTema() {
        const idx = (temas.indexOf(temaAtual) + 1) % temas.length;
        const t = aplicarTema(temas[idx]);
        toast(`Tema: ${t.nome} (${idx + 1}/${TEMAS.length})`);
    }

    /* ================= BANCO DE DADOS (v4): um banco separado por usuário =================
       ROOT.usuarios       -> quem usa o sistema (nome, PIN, perfil)
       ROOT.dados[userId]  -> banco DESTE usuário: pessoas (a quem empresta o cartão), cartões, categorias, lançamentos
       db                  -> atalho para o banco do usuário logado: todo o app trabalha em db.* */
    const CHAVES_LISTA = ['pessoas','cartoes','categorias','pessoasInativas','cartoesInativos','categoriasInativas','emprestimos','despesas','pagamentos','gc20Lixeira','gc20Fechamentos'];
    function novoDataset() { return { pessoas: [], cartoes: [], categorias: ["🛍 Mercado/Compras", "🚗 Transporte/Veículo", "🏠 Casa/Contas"], pessoasInativas: [], cartoesInativos: [], categoriasInativas: [], emprestimos: [], despesas: [], pagamentos: [], comprovantes: {}, gc20Lixeira: [], gc20Fechamentos: [], gc20Preferencias: {} }; }
    function normalizarDataset(ds) {
        ds = ds && typeof ds === 'object' ? ds : {};
        CHAVES_LISTA.forEach(k => { if (!Array.isArray(ds[k])) ds[k] = []; });
        if (!ds.comprovantes || typeof ds.comprovantes !== 'object') ds.comprovantes = {};
        if (!Array.isArray(ds.gc20Lixeira)) ds.gc20Lixeira = [];
        if (!Array.isArray(ds.gc20Fechamentos)) ds.gc20Fechamentos = [];
        if (!ds.gc20Preferencias || typeof ds.gc20Preferencias !== 'object') ds.gc20Preferencias = {};
        ds.cartoes = ds.cartoes.map(c => typeof c === 'string' ? { nome: c, fechamento: 25, vencimento: 5 } : c);
        delete ds.usuarios; delete ds.versao; delete ds.usuarioNome; // não pertencem ao banco do usuário
        return ds;
    }
    function vincularDataset(ds) { // db.usuarios continua funcionando (aponta para ROOT.usuarios) e não entra no JSON do usuário
        if (!Object.getOwnPropertyDescriptor(ds, 'usuarios')) Object.defineProperty(ds, 'usuarios', { get: () => ROOT.usuarios, set: v => { ROOT.usuarios = v; }, enumerable: false, configurable: true });
        return ds;
    }
    let migrouParaV4 = false;
    function carregarRoot() {
        let bruto = null; try { bruto = JSON.parse(localStorage.getItem(DB_NOME)); } catch (e) {}
        if (bruto && bruto.versao === 'v4' && bruto.dados && typeof bruto.dados === 'object') {
            bruto.usuarios = Array.isArray(bruto.usuarios) ? bruto.usuarios : [];
            Object.keys(bruto.dados).forEach(k => { bruto.dados[k] = normalizarDataset(bruto.dados[k]); });
            return bruto;
        }
        if (bruto && (Array.isArray(bruto.despesas) || Array.isArray(bruto.usuarios))) { // formato antigo (um banco só): vira o banco do primeiro administrador
            try { localStorage.setItem(DB_NOME + '_antes_v4', localStorage.getItem(DB_NOME)); } catch (e) {}
            const usuarios = Array.isArray(bruto.usuarios) ? bruto.usuarios : [];
            const dono = usuarios.find(u => u.role === 'admin') || usuarios[0];
            const root = { versao: 'v4', usuarios, dados: {} };
            const ds = normalizarDataset(bruto);
            if (dono) root.dados[dono.id] = ds;
            else root.dados.__novo = ds;
            migrouParaV4 = true; return root;
        }
        return { versao: 'v4', usuarios: [], dados: {} };
    }
    // ===== Versão do formato dos dados: cada passo leva o banco de um formato para o seguinte =====
    const SCHEMA_ATUAL = 2;
    const MIGRACOES = { 0: root => { /* 4.0 a 4.2: ainda sem número de formato; nada a converter */ }, 1: root => { Object.keys(root.dados || {}).forEach(k => { const ds = root.dados[k] || (root.dados[k] = {}); if (!Array.isArray(ds.gc20Lixeira)) ds.gc20Lixeira = []; if (!Array.isArray(ds.gc20Fechamentos)) ds.gc20Fechamentos = []; if (!ds.gc20Preferencias || typeof ds.gc20Preferencias !== 'object') ds.gc20Preferencias = {}; }); } };
    function migrarSchema(root) { let v = parseInt(root.schema) || 0; while (v < SCHEMA_ATUAL) { if (MIGRACOES[v]) MIGRACOES[v](root); v++; } root.schema = SCHEMA_ATUAL; root.appVersao = APP_VERSION; return root; }
    let ROOT = migrarSchema(carregarRoot());
    let db = vincularDataset(normalizarDataset(novoDataset())); // banco vazio até alguém entrar
    function gravarRoot() { localStorage.setItem(DB_NOME, JSON.stringify(ROOT)); }
    if (migrouParaV4) { try { gravarRoot(); } catch (e) {} }
    function chavePendente() { return 'gc_pendente_envio_' + (typeof currentUser !== 'undefined' && currentUser ? currentUser.id : ''); }
    // URL da nuvem: 1) a salva pelo administrador neste aparelho; 2) a do arquivo config.json do servidor (subido UMA vez; as atualizações do app nunca o substituem); 3) a constante do index
    let urlConfigServidor = localStorage.getItem('gc_url_config') || '', statusConfigServidor = 'pendente'; // 'ok' | 'ausente' | 'pendente'
    function urlNuvem() { return (localStorage.getItem('gc_drive_webhook') || urlConfigServidor || URL_NUVEM_APP || '').trim(); }
    async function carregarConfigNuvem() {
        try {
            const r = await fetch('config.json?t=' + Date.now(), { cache: 'no-store' });
            if (!r.ok) throw new Error('sem config');
            const c = await r.json(); const u = c && typeof c.urlNuvem === 'string' ? c.urlNuvem.trim() : '';
            if (/^https:\/\/script\.google\.com\//.test(u)) { urlConfigServidor = u; try { localStorage.setItem('gc_url_config', u); } catch (e) {} statusConfigServidor = 'ok'; }
            else statusConfigServidor = navigator.onLine ? 'ausente' : 'pendente';
        } catch (e) { statusConfigServidor = navigator.onLine ? 'ausente' : 'pendente'; }
        carregarWebhook();
    }
    const promessaConfig = carregarConfigNuvem();
    // Quem configurou a URL por usuário (versão 4.0) passa a usar a URL única
    function migrarWebhookGlobal() {
        if (localStorage.getItem('gc_drive_webhook')) return;
        const ordem = ROOT.usuarios.filter(u => u.role === 'admin').concat(ROOT.usuarios);
        for (const u of ordem) { const w = localStorage.getItem('gc_drive_webhook_' + u.id); if (w) { localStorage.setItem('gc_drive_webhook', w); return; } }
    }
    migrarWebhookGlobal();
    // Troca o banco do usuário logado (restauração, importação, nuvem) mantendo ROOT e db sincronizados
    function trocarDataset(ds) { ds = normalizarDataset(ds); ROOT.dados[typeof currentUser !== 'undefined' && currentUser ? currentUser.id : '__novo'] = ds; db = vincularDataset(ds); return db; }
    // Abre o banco do usuário que entrou (cria se não existir) e corrige referências quebradas
    function abrirBancoDoUsuario(user) {
        let criado = false;
        if (!ROOT.dados[user.id]) {
            if (ROOT.dados.__novo && ROOT.usuarios.length === 1) ROOT.dados[user.id] = ROOT.dados.__novo;
            else { const ds = novoDataset(); ds.pessoas = [user.nome]; ROOT.dados[user.id] = ds; }
            delete ROOT.dados.__novo; criado = true;
        }
        db = vincularDataset(normalizarDataset(ROOT.dados[user.id]));
        const n = sanearDataset(db);
        if (criado || n > 0) salvarDB();
        gc15InicializarHistorico();
        snapshotDiario();
    }
    // Garante que tudo o que um lançamento cita (pessoa, cartão, categoria) exista nos cadastros, sem nomes repetidos nem ids duplicados
    function sanearDataset(ds) {
        let n = 0; const T = v => String(v == null ? '' : v).trim();
        const unicos = arr => { const vistos = new Set(); const out = []; arr.forEach(x => { const k = T(x); if (k && !vistos.has(k)) { vistos.add(k); out.push(k); } else n++; }); return out; };
        ds.pessoas = unicos(ds.pessoas); ds.categorias = unicos(ds.categorias);
        const vistosC = new Set(); ds.cartoes = ds.cartoes.filter(c => { const nm = T(c && c.nome); if (!nm || vistosC.has(nm)) { n++; return false; } vistosC.add(nm); c.nome = nm; return true; });
        const temP = new Set(ds.pessoas), temC = new Set(ds.cartoes.map(c => c.nome)), temK = new Set(ds.categorias);
        const garante = (set, valor, criar) => { if (valor && !set.has(valor)) { set.add(valor); criar(valor); n++; } };
        ds.despesas.forEach(d => { garante(temP, d.pessoa, v => ds.pessoas.push(v)); garante(temC, d.cartao, v => ds.cartoes.push({ nome: v, fechamento: 25, vencimento: 5 })); garante(temK, d.categoria, v => ds.categorias.push(v)); });
        ds.pagamentos.forEach(p => garante(temP, p.pessoa, v => ds.pessoas.push(v)));
        [ds.despesas, ds.pagamentos].forEach(lista => { const ids = new Set(); let max = 0; lista.forEach(x => { if (+x.id > max) max = +x.id; });
            lista.forEach(x => { if (x.id == null || ids.has(x.id)) { x.id = ++max; n++; } ids.add(x.id); }); });
        return n;
    }

    let currentUser = null; 
    let cartoesSelCal = [];
    let cartoesSelExt = [];
    let dataCalendario = new Date(); dataCalendario.setDate(1);
    let visaoDashboardAtual = 'pessoa';
    let base64Desp = null; let base64Pag = null;
    
    /* ================= GESTCARD 1.5: SEGURANÇA, AUDITORIA E HISTÓRICO ================= */
    const GC15_MAX_HIST = 500;
    let gc15UltimoEstado = null;
    function gc15Chave(sufixo) { return 'gc15_' + sufixo + '_' + (currentUser && currentUser.id ? currentUser.id : 'sem_usuario'); }
    function gc15LerHistorico() { try { const a = JSON.parse(localStorage.getItem(gc15Chave('historico')) || '[]'); return Array.isArray(a) ? a : []; } catch(e) { return []; } }
    function gc15GravarHistorico(lista) { try { localStorage.setItem(gc15Chave('historico'), JSON.stringify(lista.slice(-GC15_MAX_HIST))); } catch(e) { /* histórico não pode impedir o salvamento principal */ } }
    function gc15ResumoItem(x) { return x ? { id:x.id, desc:x.desc||'', pessoa:x.pessoa||'', cartao:x.cartao||'', valor:Number(x.valor)||0, data:x.data||x.dataCompra||'', dataRef:x.dataRef||'', categoria:x.categoria||'', pagoEm:x.pagoEm||'', acordoPagoId:x.acordoPagoId||null } : null; }
    function gc15Snapshot() {
        const map = {};
        ['despesas','pagamentos'].forEach(tipo => (db[tipo]||[]).forEach(x => { const id = String(x.id); map[tipo+':'+id] = gc15ResumoItem(x); }));
        return map;
    }
    function gc15RegistrarMudancas() {
        if (!currentUser) return;
        const agora = gc15Snapshot();
        if (gc15UltimoEstado) {
            const antes = gc15UltimoEstado, chaves = new Set([...Object.keys(antes), ...Object.keys(agora)]), eventos=[];
            chaves.forEach(k => {
                const a=antes[k], b=agora[k]; if (!a && b) eventos.push({tipo:'criado', entidade:k.split(':')[0], item:b});
                else if (a && !b) eventos.push({tipo:'removido', entidade:k.split(':')[0], item:a});
                else if (a && b && JSON.stringify(a)!==JSON.stringify(b)) eventos.push({tipo:'alterado', entidade:k.split(':')[0], antes:a, item:b});
            });
            if (eventos.length) {
                const hist=gc15LerHistorico(), usuario=currentUser.nome||'Usuário';
                eventos.slice(0,100).forEach(ev=>hist.push({quando:new Date().toISOString(), usuario, ...ev}));
                gc15GravarHistorico(hist);
            }
        }
        gc15UltimoEstado = agora;
    }
    function gc15InicializarHistorico() { gc15UltimoEstado = gc15Snapshot(); }
    function gc15Esc(s) { return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
    function gc15ExecutarAuditoria() {
        if (!currentUser) return;
        const achados=[], despesas=db.despesas||[], pagamentos=db.pagamentos||[];
        function checar(lista,tipo) {
            const ids=new Map(), duplicatas=new Map();
            lista.forEach((x,i)=>{
                if (!x || typeof x!=='object') { achados.push({nivel:'erro',titulo:'Registro inválido',detalhe:`${tipo}: item ${i+1} não é um objeto válido.`}); return; }
                if (x.id==null || x.id==='') achados.push({nivel:'alerta',titulo:'Registro sem identificador',detalhe:`${tipo}: ${x.desc||'Item '+(i+1)}.`});
                else { const k=String(x.id); if(ids.has(k)) achados.push({nivel:'erro',titulo:'Identificador duplicado',detalhe:`${tipo}: ID ${k} aparece mais de uma vez.`}); ids.set(k,true); }
                const chave=[String(x.pessoa||'').trim().toUpperCase(),String(x.desc||'').trim().toUpperCase(),String(x.data||x.dataCompra||''),String(x.dataRef||''),Number(x.valor)||0].join('|');
                if (chave.replace(/\|/g,'').trim()) { if(duplicatas.has(chave)) achados.push({nivel:'alerta',titulo:'Possível lançamento duplicado',detalhe:`${tipo}: ${x.desc||'Sem descrição'} · ${x.pessoa||'Sem pessoa'} · ${brl(Number(x.valor)||0)}. Confira antes de alterar.`}); else duplicatas.set(chave,true); }
                if (!String(x.pessoa||'').trim()) achados.push({nivel:'alerta',titulo:'Pessoa não informada',detalhe:`${tipo}: ${x.desc||'Registro '+(i+1)}.`});
                if (!Number.isFinite(Number(x.valor)) || Number(x.valor)<=0) achados.push({nivel:'erro',titulo:'Valor inválido',detalhe:`${tipo}: ${x.desc||'Registro '+(i+1)}.`});
                if (tipo==='Compra' && !String(x.cartao||'').trim()) achados.push({nivel:'alerta',titulo:'Cartão não informado',detalhe:`${x.desc||'Compra '+(i+1)}.`});
            });
        }
        checar(despesas,'Compra'); checar(pagamentos,'Recebimento');
        // Confere sequências de parcelas quando a descrição usa o padrão (parcela/total).
        const gruposParc=new Map();
        despesas.forEach(x=>{ const m=String(x.desc||'').match(/^(.*)\s+\((\d+)\/(\d+)\)$/); if(!m) return; const chave=[m[1].trim().toUpperCase(),x.pessoa||'',x.cartao||'',x.dataCompra||''].join('|'); if(!gruposParc.has(chave)) gruposParc.set(chave,{total:Number(m[3]),nums:[],desc:m[1]}); const g=gruposParc.get(chave); g.total=Math.max(g.total,Number(m[3])); g.nums.push(Number(m[2])); });
        gruposParc.forEach(g=>{ const nums=new Set(g.nums); for(let i=1;i<=g.total;i++) if(!nums.has(i)) achados.push({nivel:'alerta',titulo:'Possível parcela ausente',detalhe:`${g.desc}: não foi localizada a parcela ${i}/${g.total}. Confira se o parcelamento está completo.`}); if(nums.size!==g.nums.length) achados.push({nivel:'erro',titulo:'Número de parcela repetido',detalhe:`${g.desc}: há numeração de parcela repetida.`}); });
        // Referências: aponta cartões/pessoas ausentes sem criar ou alterar cadastros.
        const pessoas=new Set((db.pessoas||[]).map(x=>String(x).toUpperCase()));
        despesas.concat(pagamentos).forEach(x=>{ if(x && x.pessoa && pessoas.size && !pessoas.has(String(x.pessoa).toUpperCase())) achados.push({nivel:'alerta',titulo:'Pessoa fora do cadastro',detalhe:`${x.desc||'Lançamento'}: ${x.pessoa}.`}); });
        const erros=achados.filter(x=>x.nivel==='erro').length, alertas=achados.length-erros;
        const resumo=document.getElementById('gc15-audit-resumo'), lista=document.getElementById('gc15-audit-lista');
        if(resumo) resumo.innerHTML=`<strong>Verificação concluída:</strong> ${despesas.length} compras e ${pagamentos.length} recebimentos analisados. <span style="color:var(--danger)">${erros} erro(s)</span> · <span style="color:var(--warning,#d97706)">${alertas} alerta(s)</span>.`;
        if(lista) lista.innerHTML=achados.length?achados.slice(0,150).map(a=>`<div class="aj-linha" style="display:block;padding:9px 0;"><strong style="color:${a.nivel==='erro'?'var(--danger)':'var(--primary)'}">${gc15Esc(a.titulo)}</strong><div class="helper" style="margin:3px 0 0;">${gc15Esc(a.detalhe)}</div></div>`).join(''):`<div class="helper" style="padding:10px 0;color:var(--success);">Nenhuma inconsistência detectada pelas verificações disponíveis. Isso não garante, por si só, que todos os dados estejam corretos.</div>`;
        if(achados.length>150 && lista) lista.innerHTML+=`<p class="helper">Exibindo os primeiros 150 apontamentos.</p>`;
    }
    function gc15RenderHistorico() {
        const el=document.getElementById('gc15-hist-lista'); if(!el) return;
        const filtro=(document.getElementById('gc15-hist-filtro')||{}).value||'todos';
        const hist=gc15LerHistorico().slice().reverse().filter(x=>filtro==='todos'||x.tipo===filtro);
        el.innerHTML=hist.length?hist.slice(0,100).map(x=>{
            const d=new Date(x.quando), quando=isNaN(d)?'Data indisponível':d.toLocaleString('pt-BR');
            const item=x.item||{}, titulo=x.tipo==='criado'?'Incluído':x.tipo==='removido'?'Removido':'Alterado';
            const detalhe=x.tipo==='alterado'?`${x.antes&&x.antes.desc||''}: ${brl(x.antes&&x.antes.valor||0)} → ${brl(item.valor||0)}`:`${item.desc||'Registro'} · ${item.pessoa||''} · ${brl(item.valor||0)}`;
            return `<div class="aj-linha" style="display:block;padding:9px 0;"><strong>${gc15Esc(titulo)} · ${x.entidade==='despesas'?'Compra':'Recebimento'}</strong><div class="helper" style="margin:2px 0;">${gc15Esc(detalhe)}</div><span class="helper">${gc15Esc(x.usuario)} · ${gc15Esc(quando)}</span></div>`;
        }).join(''):'<p class="helper">Nenhuma alteração registrada ainda neste aparelho.</p>';
    }
    function gc15ExportarHistorico() {
        const dados=gc15LerHistorico(); const blob=new Blob([JSON.stringify({app:'GestCard',versao:'1.5',exportadoEm:new Date().toISOString(),historico:dados},null,2)],{type:'application/json'});
        const url=URL.createObjectURL(blob), a=document.createElement('a'); a.href=url; a.download='GestCard-historico-'+(currentUser&&currentUser.id||'usuario')+'.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    function gc15FalhasLogin() { try { return JSON.parse(localStorage.getItem('gc15_login_falhas')||'{"n":0,"ate":0}'); } catch(e) { return {n:0,ate:0}; } }
    function gc15RegistrarFalhaLogin() { const x=gc15FalhasLogin(); x.n=(x.n||0)+1; if(x.n>=5){x.ate=Date.now()+30000;x.n=0;} try{localStorage.setItem('gc15_login_falhas',JSON.stringify(x));}catch(e){} }
    function gc15LimparFalhasLogin() { try{localStorage.removeItem('gc15_login_falhas');}catch(e){} }

    function salvarDB() {
        try { gravarRoot(); gc15RegistrarMudancas(); alteracoes++; if (currentUser) localStorage.setItem(chavePendente(), '1'); snapshotPorTempo(); return true; }
        catch (e) { toast('⚠️ Memória do aparelho cheia! Baixe um backup e apague comprovantes antigos.', 'erro'); return false; }
    }

    // Comprovantes: a mesma foto de uma compra parcelada fica guardada UMA vez só
    function obterComprovante(x) { return x.comprovante || ((db.comprovantes || {})[x.comprovanteId]) || null; }
    function compactarComprovantes() {
        db.comprovantes = db.comprovantes || {}; let mudou = false;
        const todos = [...db.despesas, ...db.pagamentos];
        const cont = {}; todos.forEach(x => { if (x.comprovante) cont[x.comprovante] = (cont[x.comprovante] || 0) + 1; });
        const idDe = {}; let n = 0;
        todos.forEach(x => { if (x.comprovante && cont[x.comprovante] > 1) { let id = idDe[x.comprovante]; if (!id) { id = idDe[x.comprovante] = 'c_dup' + (++n) + '_' + Date.now(); db.comprovantes[id] = x.comprovante; } x.comprovanteId = id; x.comprovante = null; mudou = true; } });
        const usados = new Set(todos.map(x => x.comprovanteId).filter(Boolean));
        Object.keys(db.comprovantes).forEach(k => { if (!usados.has(k)) { delete db.comprovantes[k]; mudou = true; } });
        if (mudou) salvarDB();
    }
    function brl(v) { return (v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
    function getLocalToday() { let d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().split('T')[0]; }

    function toast(msg, tipo) {
        let t = document.getElementById('toast-app');
        if (!t) { t = document.createElement('div'); t.id = 'toast-app'; document.body.appendChild(t); } // o aviso não existia no HTML: as mensagens nunca apareciam
        t.className = 'show ' + (tipo || 'ok');
        t.textContent = msg;
        clearTimeout(t._h); t._h = setTimeout(() => t.className = '', 3500);
    }

    /* ================= LOGIN SEGURO (PRIVACIDADE MÁXIMA) ================= */
    window.onload = () => {
        let savedSession = localStorage.getItem('gc_logged_user') || sessionStorage.getItem('gc_logged_user');
        if (savedSession && db.usuarios) {
            let u = db.usuarios.find(x => x.id === savedSession);
            if(u && u.ativo) { executarLoginReal(u); return; }
        }
        renderizarTelaLogin();
    };

    function renderizarTelaLogin() {
        document.getElementById('app-wrapper').style.display = 'none';
        document.getElementById('tela-lock').style.display = 'flex';
        document.getElementById('login-nome').value = '';
        document.getElementById('login-pin').value = '';
        let usersAtivos = db.usuarios ? db.usuarios.filter(u => u.ativo) : [];
        if (usersAtivos.length === 0) { prepararLoginNuvem(); return; } // aparelho sem usuários: depende de haver nuvem ou não
        aplicarModoLogin('local');
    }
    // Aparelho novo: com a nuvem configurada, a pessoa entra com o nome e o PIN que o administrador criou
    // (só aparece "criar administrador" se o cadastro central estiver vazio, e exige o código do administrador)
    async function prepararLoginNuvem() {
        const g = id => document.getElementById(id);
        g('login-main-title').innerText = 'ACESSO SEGURO'; g('login-subtitle').innerText = 'Conferindo o cadastro...';
        g('login-aviso-novo').style.display = 'none'; g('btn-importar-login').style.display = 'none';
        await promessaConfig;
        if (!urlNuvem()) return aplicarModoLogin('local-admin');
        if (!navigator.onLine) return aplicarModoLogin('offline');
        try { const r = await nuvemPost({ acao: 'status_cadastro' }); aplicarModoLogin(r && r.vazio ? 'cadastro-vazio' : 'nuvem'); }
        catch (e) { aplicarModoLogin('offline'); }
    }
    let modoLogin = 'local';
    function aplicarModoLogin(modo) {
        modoLogin = modo; const g = id => document.getElementById(id);
        g('login-aviso-novo').style.display = 'none'; g('btn-importar-login').style.display = 'none';
        if (modo === 'local-admin') { // sem nuvem: uso só neste aparelho
            g('login-main-title').innerText = 'CRIAR ADMIN'; g('login-subtitle').innerText = 'Defina seu acesso Mestre';
            g('login-aviso-novo').style.display = 'block';
            g('login-aviso-novo').innerHTML = ROOT.dados.__novo ? 'Os dados do seu backup já foram carregados. <strong>Crie o seu acesso</strong> (nome e PIN) para abri-los.' : 'Este aparelho ainda não tem nenhum usuário e a nuvem do app não está configurada. O acesso criado aqui é o administrador <strong>só deste aparelho</strong>.';
            g('btn-importar-login').style.display = 'block';
        } else if (modo === 'cadastro-vazio') {
            g('login-main-title').innerText = 'ACESSO SEGURO'; g('login-subtitle').innerText = 'O cadastro de usuários ainda não foi configurado';
            g('login-aviso-novo').style.display = 'block';
            g('login-aviso-novo').innerHTML = 'O administrador ainda não criou o cadastro central de usuários. Peça a ele para concluir a configuração no Google. Depois você entra aqui com o nome e o PIN que ele criar para você.';
        } else if (modo === 'nuvem') {
            g('login-main-title').innerText = 'ACESSO SEGURO'; g('login-subtitle').innerText = 'Entre com o nome e o PIN que o administrador criou para você';
        } else if (modo === 'offline') {
            g('login-main-title').innerText = 'ACESSO SEGURO'; g('login-subtitle').innerText = 'Sem conexão com a nuvem. Conecte-se à internet para entrar neste aparelho.';
        } else {
            g('login-main-title').innerText = 'ACESSO SEGURO'; g('login-subtitle').innerText = 'Informe seus dados para continuar';
        }
    }

    function manterConectado() { let c = document.getElementById('login-manter'); return c ? c.checked : true; }

    async function tentarLogin() {
        const bloqueio = gc15FalhasLogin();
        if (bloqueio.ate && Date.now() < bloqueio.ate) { const faltam=Math.ceil((bloqueio.ate-Date.now())/1000); return toast(`Muitas tentativas. Aguarde ${faltam} segundos.`, 'erro'); }
        let nome = document.getElementById('login-nome').value.trim().toUpperCase();
        let pin = document.getElementById('login-pin').value.trim();
        if(!nome || pin.length !== 4) return toast("Preencha Nome e PIN (4 dígitos).", "erro");
        let usersAtivos = db.usuarios ? db.usuarios.filter(u => u.ativo) : [];

        // Sem nuvem e sem usuários: administrador só deste aparelho
        if (usersAtivos.length === 0 && !urlNuvem()) {
            const novoAdmin = { id: 'admin_' + Date.now(), nome: nome, pin: pin, role: 'admin', ativo: true };
            ROOT.usuarios.push(novoAdmin); salvarDB();
            executarLoginReal(novoAdmin, manterConectado());
            return;
        }
        // Usuário deste aparelho (funciona sem internet)
        let u = usersAtivos.find(x => x.nome === nome && (x.pin === pin || (x.pinTemp && x.pinTemp === pin && Date.now() < (x.pinTempAte || 0))));
        if(u) {
            if (u.pinTemp) { if (u.pin !== pin) u.pin = pin; delete u.pinTemp; delete u.pinTempAte; try { gravarRoot(); } catch (e) {} } // entrou com o PIN do e-mail: ele vira o PIN oficial
            executarLoginReal(u, manterConectado());
            return;
        }
        // Aparelho novo, ou PIN trocado em outro aparelho: confere no cadastro central
        if (urlNuvem()) {
            if (!navigator.onLine) return toast('Sem internet para conferir o seu acesso.', 'erro');
            const r = await loginNuvem(nome, pin);
            if (r && r.ok && r.usuario && r.usuario.nome) { executarLoginReal(adotarUsuarioDaNuvem(r.usuario, pin), manterConectado()); return; }
            document.getElementById('login-pin').value = '';
            if (!(r && r.erro === 'rede')) gc15RegistrarFalhaLogin();
            return toast(r && r.erro === 'rede' ? 'Não consegui falar com a nuvem.' : (msgErroNuvem[r && r.erro] || 'Nome ou PIN incorretos!'), 'erro');
        }
        gc15RegistrarFalhaLogin();
        toast("Nome ou PIN incorretos!", "erro");
        document.getElementById('login-pin').value = '';
    }

    function executarLoginReal(user, manter) {
        gc15LimparFalhasLogin();
        currentUser = user; abrirBancoDoUsuario(user);
        // manter === true: lembra neste aparelho; false: só até fechar o app; undefined: não muda (sessão restaurada)
        if (manter === true) { localStorage.setItem('gc_logged_user', user.id); sessionStorage.removeItem('gc_logged_user'); }
        else if (manter === false) { sessionStorage.setItem('gc_logged_user', user.id); localStorage.removeItem('gc_logged_user'); }
        document.getElementById('tela-lock').style.display = 'none';
        let wrap = document.getElementById('app-wrapper');
        wrap.style.display = 'block'; setTimeout(()=> wrap.style.opacity = '1', 50);
        document.getElementById('header-user-name').innerText = user.nome;

        cadastroVazio = null; aplicarPainelAdmin();

        compactarComprovantes(); { const nr = rolarAcordosEmAberto(); if (nr) setTimeout(() => toast(`↻ ${nr} acordo(s) em aberto passaram para este mês. Se algum já foi pago, abra-o e toque em "Marcar acordo como pago".`), 1800); }
        carregarWebhook();
        montarFiltrosGlobais();
        carregarSelectsGerais();
        restaurarTelaDepoisDeAtualizar();
        promessaConfig.then(() => { prepararOverlaySync(); sincronizarManual(false, false); }); 
        iniciarPushDiario();
        iniciarBloqueio(manter === undefined);
        setTimeout(verificarCadastroCentral, 4000); atualizarPapelNuvem();
        setTimeout(backupAutomatico, 20000); if (!window.__bkpTimer) window.__bkpTimer = setInterval(backupAutomatico, 30 * 60000);
    }

    function fazerLogout() { 
        sessionStorage.removeItem('gc_logged_user'); localStorage.removeItem('gc_logged_user');
        esconderBloqueio(); currentUser = null;
        document.getElementById('app-wrapper').style.opacity = '0'; 
        setTimeout(()=> renderizarTelaLogin(), 300); 
    }

    /* ================= ISOLAMENTO DE DADOS ================= */
    function obterDespesasPermitidas() { return db.despesas; } // cada usuário só tem o próprio banco
    function obterPagamentosPermitidos() { return db.pagamentos; }

    const MESES_ABREV = ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
    function formatarMesAno(mesStr) { if(!mesStr || !mesStr.includes('-')) return mesStr; let [ano, mes] = mesStr.split('-'); return `${MESES_ABREV[parseInt(mes)-1]}/${ano}`; }
    function getIniciais(nome) { if(!nome) return '?'; let partes = nome.replace(/[^a-zA-ZÀ-ÿ\s]/g, '').trim().split(' '); if(partes.length === 1) return partes[0].substring(0, 2).toUpperCase(); return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase(); }

    /* ================= IMPORTAÇÃO DE BACKUP PROTEGIDA ================= */
    function importarBackup(e) {
        const f = e.target.files[0]; if(!f) return;
        if (/\.xlsx?$/i.test(f.name)) return importarPlanilha(e);
        const r = new FileReader();
        r.onload = ev => {
            try {
                const novo = JSON.parse(ev.target.result);
                const semUsuarios = !currentUser && ROOT.usuarios.length === 0;
                if (novo && novo.versao === 'v4' && novo.dados && !Array.isArray(novo.despesas)) { // backup geral (todos os usuários)
                    if (!semUsuarios && !(currentUser && currentUser.role === 'admin')) { e.target.value = ''; return toast('Só o administrador restaura o backup geral.', 'erro'); }
                    if (!confirm('Restaurar o backup GERAL? Isso SUBSTITUI os dados de TODOS os usuários deste aparelho.')) { e.target.value = ''; return; }
                    if (currentUser) exportarBackupGeral(); // cópia de segurança do que existe agora
                    ROOT = { versao: 'v4', usuarios: Array.isArray(novo.usuarios) ? novo.usuarios : [], dados: {} };
                    Object.keys(novo.dados).forEach(k => { ROOT.dados[k] = normalizarDataset(novo.dados[k]); });
                } else if (novo && Array.isArray(novo.despesas)) { // backup de um usuário (ou backup antigo)
                    const usuariosBackup = Array.isArray(novo.usuarios) ? novo.usuarios.filter(u => u && u.id && u.nome && u.pin) : []; // backups da nuvem/Drive não trazem PIN: nesse caso os dados esperam o acesso ser criado
                    const ds = normalizarDataset(novo);
                    if (currentUser) {
                        if (!confirm(`Substituir TODOS os seus dados atuais por este backup (${ds.despesas.length} despesas)?`)) { e.target.value = ''; return; }
                        exportarBackup(true); criarSnapshot('Antes de restaurar backup'); trocarDataset(ds); sanearDataset(db);
                    } else if (ROOT.usuarios.length === 0 && usuariosBackup.length) { // tela de entrada: restaura o(s) usuário(s) do backup
                        ROOT.usuarios = usuariosBackup; const dono = usuariosBackup.find(u => u.role === 'admin') || usuariosBackup[0]; ROOT.dados[dono.id] = ds;
                    } else ROOT.dados.__novo = ds; // sem usuário no backup: o primeiro acesso criado recebe estes dados
                } else { e.target.value = ''; return toast('Arquivo inválido: Não é um backup do GestCard.', 'erro'); }
                salvarDB(); toast('✅ Dados restaurados!');
                setTimeout(() => window.location.reload(), 1500);
            } catch (err) { toast('Erro ao ler arquivo de backup.', 'erro'); }
            e.target.value = '';
        };
        r.readAsText(f, "UTF-8");
    }

    // Pacote de UM usuário: mesmo formato do banco antigo (compatível com a nuvem e com backups anteriores)
    function pacoteDoUsuario(comPin) {
        const p = Object.assign({}, db); // cópia rasa; "usuarios" não é copiado (propriedade invisível)
        p.usuarios = [{ id: currentUser.id, nome: currentUser.nome, role: currentUser.role, ativo: true, email: currentUser.email || '' }];
        if (comPin) p.usuarios[0].pin = currentUser.pin;
        p.usuarioNome = currentUser.nome; p.versao = 'v4';
        return p;
    }
    function baixarJson(obj, nome) {
        const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob); const a = document.createElement('a');
        a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
    function exportarBackup(auto = false) {
        if (!currentUser) return;
        baixarJson(pacoteDoUsuario(true), `GestCard_${currentUser.nome.replace(/[^a-zA-Z0-9]/g, '')}_${new Date().toISOString().substring(0,10)}.json`);
        toast(auto ? "Backup de segurança baixado." : "Backup baixado com sucesso!");
    }
    function exportarBackupGeral() { baixarJson(ROOT, `GestCard_GERAL_${new Date().toISOString().substring(0,10)}.json`); toast("Backup geral baixado."); }

    /* ================= IMPORTAÇÃO DE PLANILHA (.xlsx) ================= */
    // Lê a planilha exportada (abas Despesas / Pagamentos / Usuarios) e reconstrói a base no formato do app.
    const XLSX_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
    const PLAN_MESES = ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];

    function carregarSheetJS() {
        return new Promise((ok, falha) => {
            if (window.XLSX) return ok();
            const s = document.createElement('script'); s.src = XLSX_CDN; s.onload = () => ok();
            s.onerror = () => falha(new Error('Sem internet para carregar o leitor de planilhas.'));
            document.head.appendChild(s);
        });
    }

    function planNorm(s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }

    function planISO(v) {
        if (v == null || v === '') return '';
        let s = String(v).trim(), m;
        if ((m = s.match(/^(\d{4})-(\d{2})-(\d{2})/))) return `${m[1]}-${m[2]}-${m[3]}`;
        if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/))) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
        if ((m = s.match(/^(\d{4})-(\d{2})$/))) return `${m[1]}-${m[2]}-01`;
        return '';
    }

    // Lê uma aba em lista de objetos {cabecalho_normalizado: valor}. Células com formato de data viram 'AAAA-MM-DD'.
    function planLerAba(ws) {
        if (!ws || !ws['!ref']) return [];
        const rg = XLSX.utils.decode_range(ws['!ref']); const cab = [];
        for (let c = rg.s.c; c <= rg.e.c; c++) { const h = ws[XLSX.utils.encode_cell({ r: rg.s.r, c })]; cab[c] = h ? planNorm(h.v) : ''; }
        const out = [];
        for (let r = rg.s.r + 1; r <= rg.e.r; r++) {
            const o = { _linha: r + 1 }; let tem = false;
            for (let c = rg.s.c; c <= rg.e.c; c++) {
                const cell = ws[XLSX.utils.encode_cell({ r, c })]; if (!cell || cell.v == null || cell.v === '' || !cab[c]) continue;
                let v = cell.v;
                if (cell.t === 'n' && cell.z && String(cell.z).toLowerCase() !== 'general' && /[dmy]/i.test(String(cell.z).replace(/"[^"]*"|\[[^\]]*\]|\\./g, ''))) {
                    v = new Date(Math.round((Math.floor(v) - 25569) * 86400000)).toISOString().substring(0, 10);
                } else if (cell.t === 'd' && cell.v instanceof Date) { v = cell.v.toISOString().substring(0, 10); }
                o[cab[c]] = v; tem = true;
            }
            if (tem) out.push(o);
        }
        return out;
    }

    function planNum(v) { if (typeof v === 'number') return v; let n = parseFloat(String(v == null ? '' : v).replace(/[R$\s]/g, '').replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')); return isNaN(n) ? NaN : n; }
    function planIdxMes(ref) { const [a, m] = ref.split('-').map(Number); return a * 12 + m; }

    // Função pura (testável): recebe {despesas, pagamentos, usuarios} e a base atual; devolve a nova base + relatório.
    function planConstruir(abas, dbAtual, baseId) {
        const T = s => String(s == null ? '' : s).trim(), U = s => T(s).toUpperCase();
        const RE_NULL = /\s*\(\s*(null|\d+)\s*\/\s*null\s*\)\s*$/i, RE_PARC = /\s*\((\d+)\/(\d+)\)\s*$/;
        const rel = { ignoradas: [], avisos: [], assinaturas: 0, acordos: 0, parcelasReagrupadas: 0, duplicadasMantidas: 0, descCorrigidas: 0 };
        let seq = 0; const novoId = () => baseId + (seq++);

        /* ---- DESPESAS ---- */
        let desp = [];
        (abas.despesas || []).forEach(o => {
            const valor = planNum(o['valor (r$)'] != null ? o['valor (r$)'] : o['valor']);
            const dc = planISO(o['data compra']); let ref = planISO(o['mes ref']).substring(0, 7);
            const pessoa = U(o['pessoa']);
            if (isNaN(valor) || !pessoa || (!dc && !ref)) { rel.ignoradas.push(`Despesas linha ${o._linha}: dados incompletos`); return; }
            if (!ref) { ref = dc.substring(0, 7); rel.avisos.push(`Despesas linha ${o._linha}: sem mês de referência, usei o mês da data da compra`); }
            desp.push({ _l: o._linha, desc: T(o['descricao']) || 'Lançamento', valor, cartao: T(o['cartao']) || null, pessoa, dataCompra: dc || (ref + '-10'), dataRef: ref, categoria: T(o['categoria']) || null });
        });

        // (1) Resíduo do bug "(null/null)": uma edição de acordo gerou 36 cópias. Mantém só o lançamento original.
        const gBug = {};
        desp.forEach(d => { if (RE_NULL.test(d.desc)) { const base = d.desc.replace(RE_NULL, '').trim(); const k = [base, d.pessoa, d.cartao, d.dataCompra].join('|'); (gBug[k] = gBug[k] || []).push(d); d._base = base; } });
        const descartar = new Set();
        Object.values(gBug).forEach(g => {
            g.sort((a, b) => a.dataRef.localeCompare(b.dataRef) || a._l - b._l);
            const orig = g.find(x => /\(\s*null\s*\/\s*null\s*\)/i.test(x.desc)) || g[0];
            g.forEach(x => { if (x === orig) { x.desc = x._base; rel.descCorrigidas++; } else { descartar.add(x); rel.ignoradas.push(`Despesas linha ${x._l}: "${x.desc}" (cópia gerada pelo bug de edição de acordo)`); } });
        });
        desp = desp.filter(d => !descartar.has(d));

        // (2) Sem cartão = acordo / dinheiro
        const idAcordo = {};
        desp.forEach(d => {
            if (d.cartao) return;
            const k = [d.desc.replace(RE_PARC, '').trim(), d.pessoa, d.dataCompra].join('|');
            if (!idAcordo[k]) { idAcordo[k] = `emp_mig_${novoId()}_${d.pessoa}`; rel.acordos++; }
            d.isEmprestimo = true; d.emprestimoId = idAcordo[k]; d.cartao = null; d.categoria = d.categoria || '💸 Dinheiro';
        });

        // (3) Mensalidades: mesma descrição/pessoa/cartão/valor repetida em 12+ meses consecutivos
        const gAss = {};
        desp.forEach(d => { if (d.isEmprestimo || RE_PARC.test(d.desc)) return; (gAss[[d.desc, d.pessoa, d.cartao, d.valor].join('|')] = gAss[[d.desc, d.pessoa, d.cartao, d.valor].join('|')] || []).push(d); });
        Object.values(gAss).forEach(g => {
            if (g.length < 12) return;
            g.sort((a, b) => a.dataRef.localeCompare(b.dataRef));
            if (!g.every((x, i) => i === 0 || planIdxMes(x.dataRef) - planIdxMes(g[i - 1].dataRef) === 1)) return;
            const id = `ass_mig_${novoId()}_${g[0].pessoa}`; g.forEach(x => { x.isAssinatura = true; x.assinaturaId = id; }); rel.assinaturas++;
        });

        // (4) Parcelas de uma mesma compra: unifica a data da compra para o app reconhecer o grupo
        const gPar = {};
        desp.forEach(d => { const m = d.desc.match(RE_PARC); if (!m || d.isEmprestimo || d.isAssinatura) return; const k = [d.desc.replace(RE_PARC, '').trim(), d.pessoa, d.cartao, m[2]].join('|'); d._n = +m[1]; (gPar[k] = gPar[k] || []).push(d); });
        Object.values(gPar).forEach(g => {
            if (g.length < 2) return;
            const ns = new Set(g.map(x => x._n)); const dias = new Set(g.map(x => x.dataCompra.substring(8, 10)));
            const difs = new Set(g.map(x => planIdxMes(x.dataRef) - x._n)); const datas = new Set(g.map(x => x.dataCompra));
            if (ns.size !== g.length || dias.size !== 1 || difs.size !== 1 || datas.size === 1) return;
            const menor = [...datas].sort()[0]; g.forEach(x => x.dataCompra = menor); rel.parcelasReagrupadas++;
        });

        // (5) Duplicadas exatas: só avisa, não apaga
        const vistos = {}; desp.forEach(d => { const k = [d.desc, d.pessoa, d.cartao, d.dataCompra, d.dataRef, d.valor].join('|'); if (vistos[k]) { rel.duplicadasMantidas++; rel.avisos.push(`Despesas linha ${d._l}: idêntica à linha ${vistos[k]} (mantida; confira se não é duplicada)`); } else vistos[k] = d._l; });

        const despesas = desp.map(d => {
            const o = { id: novoId(), desc: d.desc, valor: d.valor, cartao: d.cartao, pessoa: d.pessoa, dataCompra: d.dataCompra, dataRef: d.dataRef, categoria: d.categoria, comprovante: null };
            if (d.isAssinatura) { o.isAssinatura = true; o.assinaturaId = d.assinaturaId; } else { o.isAssinatura = false; o.assinaturaId = null; }
            if (d.isEmprestimo) { o.isEmprestimo = true; o.emprestimoId = d.emprestimoId; o.jurosRegra = null; }
            return o;
        });

        /* ---- PAGAMENTOS ---- */
        const pagamentos = [];
        (abas.pagamentos || []).forEach(o => {
            const valor = planNum(o['valor (r$)'] != null ? o['valor (r$)'] : o['valor']); const data = planISO(o['data recebimento'] || o['data']);
            let ref = planISO(o['mes ref']).substring(0, 7); const pessoa = U(o['pessoa']);
            if (isNaN(valor) || !pessoa || (!data && !ref)) { rel.ignoradas.push(`Pagamentos linha ${o._linha}: dados incompletos`); return; }
            if (!ref) ref = data.substring(0, 7);
            let desc = T(o['descricao']);
            if (/^\d{4}-\d{2}-\d{2}$/.test(desc)) { desc = `Recebimento (${PLAN_MESES[+desc.substring(5, 7) - 1]}/${desc.substring(0, 4)})`; rel.avisos.push(`Pagamentos linha ${o._linha}: a descrição tinha virado uma data na planilha; troquei por "${desc}"`); }
            pagamentos.push({ id: novoId(), desc: desc || 'Recebimento', pessoa, valor, data: data || (ref + '-10'), dataRef: ref, comprovante: null, isAssinatura: false, assinaturaId: null });
        });

        /* ---- LISTAS (cartões, categorias, pessoas) ---- */
        const cartoes = (dbAtual.cartoes || []).map(c => typeof c === 'string' ? { nome: c, fechamento: 25, vencimento: 5 } : c);
        const nomesCart = new Set(cartoes.map(c => c.nome)); const cartNovos = [];
        despesas.forEach(d => { if (d.cartao && !nomesCart.has(d.cartao)) { nomesCart.add(d.cartao); cartNovos.push(d.cartao); cartoes.push({ nome: d.cartao, fechamento: 25, vencimento: 5 }); } });
        const categorias = [...new Set([...(dbAtual.categorias || []), ...despesas.map(d => d.categoria).filter(Boolean)])];
        const pessoas = [...new Set([...(dbAtual.pessoas || []), ...despesas.map(d => d.pessoa), ...pagamentos.map(p => p.pessoa), ...(abas.usuarios || []).map(u => U(u['nome'])).filter(Boolean)])];

        const novo = Object.assign({}, dbAtual, { cartoes, categorias, pessoas, despesas, pagamentos });
        return { novo, rel, cartNovos };
    }

    function importarPlanilha(e) {
        const f = e.target.files[0]; if (!f) return;
        const limpar = () => { e.target.value = ''; };
        toast('Lendo planilha...');
        Promise.all([f.arrayBuffer(), carregarSheetJS()]).then(([buf]) => {
            const wb = XLSX.read(buf, { type: 'array', cellNF: true });
            const aba = n => { const k = wb.SheetNames.find(s => planNorm(s) === n); return k ? planLerAba(wb.Sheets[k]) : null; };
            const abas = { despesas: aba('despesas'), pagamentos: aba('pagamentos'), usuarios: aba('usuarios') };
            if (!abas.despesas) { limpar(); return toast('Planilha inválida: não achei a aba "Despesas".', 'erro'); }
            const { novo, rel, cartNovos } = planConstruir(abas, db, Date.now());
            let msg = `PLANILHA LIDA\n\n• Despesas: ${novo.despesas.length}\n• Pagamentos: ${novo.pagamentos.length}\n• Pessoas: ${novo.pessoas.length}\n• Cartões: ${novo.cartoes.length}` + (cartNovos.length ? ` (novos, com fechamento 25 e vencimento 5: ${cartNovos.join(', ')})` : '') + `\n• Categorias: ${novo.categorias.length}\n• Mensalidades reconhecidas: ${rel.assinaturas}\n• Acordos/dinheiro (sem cartão): ${rel.acordos}\n• Parcelamentos reagrupados: ${rel.parcelasReagrupadas}`;
            if (rel.ignoradas.length) msg += `\n\nNÃO IMPORTADAS (${rel.ignoradas.length}):\n- ` + rel.ignoradas.slice(0, 4).join('\n- ') + (rel.ignoradas.length > 4 ? `\n- ...e mais ${rel.ignoradas.length - 4}` : '');
            if (rel.avisos.length) msg += `\n\nAVISOS (${rel.avisos.length}):\n- ` + rel.avisos.slice(0, 3).join('\n- ') + (rel.avisos.length > 3 ? `\n- ...e mais ${rel.avisos.length - 3}` : '');
            msg += `\n\nIsto SUBSTITUI despesas e pagamentos atuais (${db.despesas.length} e ${db.pagamentos.length}). Os logins são mantidos. Um backup JSON do estado atual será baixado antes. Continuar?`;
            if (!confirm(msg)) { limpar(); return; }
            if (db.despesas.length || db.pagamentos.length) exportarBackup(true);
            criarSnapshot('Antes de importar planilha'); trocarDataset(novo); sanearDataset(db); salvarDB(); limpar();
            toast('✅ Planilha migrada com sucesso!');
            setTimeout(() => window.location.reload(), 1500);
        }).catch(err => { limpar(); toast('Erro ao ler planilha: ' + err.message, 'erro'); });
    }

    /* ================= SYNC NUVEM ================= */
    function carregarWebhook() {
        const el = document.getElementById('drive-webhook'); const local = localStorage.getItem('gc_drive_webhook') || ''; if (el) el.value = local;
        const st = document.getElementById('status-config-nuvem'); if (!st) return;
        if (statusConfigServidor === 'ok') st.textContent = '✅ config.json encontrado no servidor' + (local && local !== urlConfigServidor ? ', mas a URL dele é DIFERENTE da salva neste aparelho (aqui vale a deste aparelho; os outros usam a do servidor).' : ': todos os aparelhos usam essa URL.');
        else if (statusConfigServidor === 'ausente') st.textContent = '⚠️ config.json NÃO encontrado no servidor: os outros aparelhos ainda não têm a URL. Toque em BAIXAR config.json e suba o arquivo UMA vez, na mesma pasta do index.html.';
        else st.textContent = 'Conferindo o servidor...';
    }
    function baixarConfigNuvem() {
        const u = (localStorage.getItem('gc_drive_webhook') || urlNuvem() || '').trim();
        if (!u) return toast('Cole primeiro a URL do script do Google no campo acima.', 'erro');
        baixarJson({ urlNuvem: u }, 'config.json'); toast('config.json baixado. Suba esse arquivo na mesma pasta do index.html (uma vez só).');
    }
    function salvarWebhook() { localStorage.setItem('gc_drive_webhook', document.getElementById('drive-webhook').value.trim()); carregarWebhook(); toast("URL da nuvem salva!"); sincronizarManual(false, false); }
    
    // Nuvem única (do administrador): cada usuário envia e baixa só a SUA aba; o script confere nome + PIN
    /* ================= SINCRONIZAÇÃO SEGURA (celular, PC e nuvem sempre iguais) =================
       1) Aparelho novo BAIXA antes de qualquer envio.  2) Nunca troca dados por um banco vazio.
       3) Cada gravação na nuvem tem um número (revisão): se outro aparelho gravou antes, os dois lados são COMBINADOS item a item (nada se perde).
       4) Antes de qualquer troca grande o app guarda um ponto de restauração.
       Os controles ficam FORA do banco do usuário (chaves gc_rev_, gc_baixou_, gc_sync_, gc_base_): a estrutura dos dados não muda. */
    let alteracoes = 0, syncEmCurso = false, syncRepetir = null;
    const chRev = () => 'gc_rev_' + currentUser.id, chBaixou = () => 'gc_baixou_' + currentUser.id, chSync = () => 'gc_sync_' + currentUser.id, chBase = () => 'gc_base_' + currentUser.id, chForcar = () => 'gc_forcar_' + currentUser.id;
    function estadoNuvem(nome, texto, dica) { const icon = document.getElementById('cloud-status-icon'); if (!icon) return; icon.innerText = texto; icon.classList.remove('synced', 'offline', 'sem-nuvem', 'sem-acesso'); if (nome) icon.classList.add(nome); icon.title = dica || ''; }
    const temMovimento = ds => !!(ds && (((ds.despesas || []).length) || ((ds.pagamentos || []).length)));
    const temConteudo = ds => temMovimento(ds) || !!(ds && (ds.cartoes || []).length);
    const resumoDataset = ds => ({ d: (ds.despesas || []).length, p: (ds.pagamentos || []).length, pe: (ds.pessoas || []).length, ca: (ds.cartoes || []).length });
    const hashRapido = txt => { let h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (let i = 0; i < txt.length; i++) { const c = txt.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36); };
    const ITENS_COM_ID = ['despesas', 'pagamentos'];
    function fotografiaBase(ds) { // o que existia na última sincronização: impressão de cada item (por id) e as listas pequenas por inteiro
        const f = { itens: {}, listas: {} };
        ITENS_COM_ID.forEach(k => { f.itens[k] = {}; (ds[k] || []).forEach(x => { f.itens[k][x.id] = hashRapido(JSON.stringify(x)); }); });
        CHAVES_LISTA.filter(k => !ITENS_COM_ID.includes(k)).forEach(k => { f.listas[k] = JSON.stringify(ds[k] || []); });
        return f;
    }
    function lerBase() { try { return JSON.parse(localStorage.getItem(chBase())); } catch (e) { return null; } }
    function registrarSync(rev, ds, baseFoto, limparPendente) {
        if (typeof rev === 'number') localStorage.setItem(chRev(), String(rev));
        localStorage.setItem(chBaixou(), '1'); localStorage.setItem(chSync(), JSON.stringify({ ts: Date.now(), rev: typeof rev === 'number' ? rev : null, nuvem: resumoDataset(ds) }));
        try { localStorage.setItem(chBase(), JSON.stringify(baseFoto || fotografiaBase(ds))); } catch (e) {}
        if (limparPendente) localStorage.removeItem(chavePendente());
        localStorage.removeItem(chForcar()); estadoNuvem('synced', 'cloud_done', 'Sincronizado'); atualizarStatusDados();
    }
    // Combina o que há neste aparelho (L) com o da nuvem (C). Com a "base" (última sincronização) decide item a item: apagado, editado ou novo
    function mesclarDatasets(L, C, base) {
        const R = JSON.parse(JSON.stringify(C)); R.comprovantes = Object.assign({}, L.comprovantes || {}, C.comprovantes || {}); const novosLocais = { despesas: 0, pagamentos: 0 };
        ITENS_COM_ID.forEach(k => {
            const bk = base && base.itens ? base.itens[k] : null, la = L[k] || [], ca = C[k] || [], mapaL = new Map(la.map(x => [String(x.id), x])), mapaC = new Map(ca.map(x => [String(x.id), x])), out = [];
            ca.forEach(c => { const id = String(c.id), l = mapaL.get(id), hc = hashRapido(JSON.stringify(c));
                if (!l) { if (bk && bk[id] !== undefined && hc === bk[id]) return; out.push(c); return; } // só na nuvem: se já existia e não mudou, foi APAGADO neste aparelho
                if (!bk || bk[id] === undefined) { out.push(c); return; } // sem base: a nuvem prevalece
                const hl = hashRapido(JSON.stringify(l)); out.push(hl === bk[id] ? c : l); }); // não mudou aqui -> o da nuvem; mudou aqui (com ou sem mudança lá) -> o deste aparelho
            la.forEach(l => { const id = String(l.id); if (mapaC.has(id)) return;
                if (bk && bk[id] !== undefined && hashRapido(JSON.stringify(l)) === bk[id]) return; // existia, não mudou aqui e sumiu da nuvem: foi APAGADO em outro aparelho
                out.push(l); novosLocais[k]++; });
            R[k] = out;
        });
        CHAVES_LISTA.filter(k => !ITENS_COM_ID.includes(k)).forEach(k => {
            const l = L[k] || [], c = C[k] || [], bl = base && base.listas ? base.listas[k] : null, sl = JSON.stringify(l), sc = JSON.stringify(c);
            if (bl !== null && bl !== undefined) { if (sl === bl) { R[k] = c; return; } if (sc === bl) { R[k] = l; return; } }
            const chave = x => k === 'cartoes' ? String(x && x.nome) : (x && typeof x === 'object' ? JSON.stringify(x) : String(x)), vistos = new Set(), out = [];
            [...c, ...l].forEach(x => { const q = chave(x); if (!vistos.has(q)) { vistos.add(q); out.push(x); } }); R[k] = out;
        });
        return { dados: R, novosLocais };
    }
    const listasIguais = (A, B) => CHAVES_LISTA.filter(k => !ITENS_COM_ID.includes(k)).every(k => JSON.stringify(A[k] || []) === JSON.stringify(B[k] || []));
    const mesmosIds = (A, B) => ITENS_COM_ID.every(k => { const a = (A[k] || []).map(x => String(x.id)).sort().join(','), b = (B[k] || []).map(x => String(x.id)).sort().join(','); return a === b; });
    async function chamarNuvem(q) { const url = urlNuvem(); const r = await fetch(url + (url.includes('?') ? '&' : '?') + 'usuario=' + encodeURIComponent(nomeNuvem(currentUser.nome)) + '&h=' + hashLogin(currentUser.nome, currentUser.pin) + q); return r.json(); }
    function lerRespostaNuvem(j) { // aceita o formato 2 (com revisão) e o antigo (script ainda não atualizado)
        if (!j) return { erro: 'sem resposta' }; if (j.erro) return { erro: j.erro, motivo: j.motivo };
        if (typeof j.rev === 'number') return { rev: j.rev, dados: j.dados || null };
        if (Array.isArray(j.despesas)) return { rev: null, dados: j }; return { rev: null, dados: null };
    }
    async function enviarParaNuvem(baseRev, forcar) {
        const corpo = { usuario: nomeNuvem(currentUser.nome), h: hashLogin(currentUser.nome, currentUser.pin), dados: pacoteDoUsuario(false), versao: 'v4' };
        if (typeof baseRev === 'number') corpo.baseRev = baseRev; if (forcar) corpo.forcar = true;
        const r = await fetch(urlNuvem(), { method: 'POST', body: JSON.stringify(corpo) }); return r.json();
    }
    function mostrarOverlaySync(msg, falhou) {
        const o = document.getElementById('overlay-sync'); if (!o) return; o.style.display = 'flex';
        document.getElementById('overlay-sync-titulo').innerText = falhou ? 'Não consegui baixar seus dados' : 'Baixando seus dados…';
        document.getElementById('overlay-sync-msg').innerText = msg || 'Aguarde: estamos trazendo da nuvem tudo o que você já tinha.';
        document.getElementById('overlay-sync-btn').style.display = falhou ? 'inline-block' : 'none'; document.getElementById('overlay-sync-fechar').style.display = falhou ? 'inline-block' : 'none';
    }
    function esconderOverlaySync() { const o = document.getElementById('overlay-sync'); if (o) o.style.display = 'none'; }

    function sincronizarManual(forcePush = false, clickUsuario = false) {
        if (!currentUser) return;
        if (!urlNuvem()) { estadoNuvem('sem-nuvem', 'cloud_off', 'Nuvem não configurada: os dados ficam só neste aparelho'); if (clickUsuario) toast("A nuvem do app ainda não foi configurada (fale com o administrador). Seus dados ficam só neste aparelho.", "erro"); return; }
        if (!navigator.onLine) { estadoNuvem('offline', 'cloud_off', 'Sem internet'); if (clickUsuario) toast("Sem internet.", "erro"); return; }
        if (syncEmCurso) { syncRepetir = { forcePush: forcePush || !!(syncRepetir && syncRepetir.forcePush), click: clickUsuario || !!(syncRepetir && syncRepetir.click) }; return; }
        syncEmCurso = true; const eu = currentUser;
        reconciliar(forcePush, clickUsuario, 0).then(r => { if (r === 'erro' && currentUser && localStorage.getItem(chBaixou()) !== '1' && document.getElementById('overlay-sync').style.display === 'flex') mostrarOverlaySync('Verifique a internet e tente de novo. Seus dados na nuvem continuam guardados.', true); else esconderOverlaySync(); })
        .catch(() => { estadoNuvem('offline', 'cloud_off', 'Falha ao sincronizar'); if (document.getElementById('overlay-sync').style.display === 'flex') mostrarOverlaySync('Verifique a internet e tente de novo. Seus dados na nuvem continuam guardados.', true); })
        .finally(() => { syncEmCurso = false; if (syncRepetir) { const r = syncRepetir; syncRepetir = null; setTimeout(() => sincronizarManual(r.forcePush, r.click), 50); } });
    }
    async function reconciliar(forcePush, click, tentativa) {
        const eu = currentUser, mesmo = () => !!currentUser && currentUser.id === eu.id;
        const baixou = localStorage.getItem(chBaixou()) === '1', revLocal = parseInt(localStorage.getItem(chRev())) || 0, pendente = localStorage.getItem(chavePendente()) === '1', forcar = localStorage.getItem(chForcar()) === '1', alt0 = alteracoes;
        estadoNuvem('', 'cloud_sync', 'Sincronizando...');
        const semAcesso = j => { tratarSemAcesso(j.motivo, click); return 'erro'; };
        // 1) olhada leve: se nada mudou em lugar nenhum, termina sem baixar nada
        if (baixou && !forcePush && !click && !pendente && !forcar) {
            const so = await chamarNuvem('&soRev=1'); if (!mesmo()) return 'ok';
            if (so && so.erro === 'sem_acesso') return semAcesso(so);
            if (so && typeof so.rev === 'number' && so.rev === revLocal) { estadoNuvem('synced', 'cloud_done', 'Sincronizado'); atualizarStatusDados(); return 'ok'; }
        }
        // 2) pedido explícito de gravar por cima (restaurar backup/ponto de restauração): a nuvem guarda uma cópia antes
        if (forcar) {
            const so = await chamarNuvem('&soRev=1'); if (!mesmo()) return 'ok'; if (so && so.erro === 'sem_acesso') return semAcesso(so);
            const baseNova = fotografiaBase(db), j2 = await enviarParaNuvem(typeof so.rev === 'number' ? so.rev : undefined, true); if (!mesmo()) return 'ok';
            if (j2 && j2.erro === 'sem_acesso') return semAcesso(j2);
            if (j2 && j2.ok === true) { registrarSync(j2.rev, db, baseNova, alteracoes === alt0); if (click) toast('Dados enviados para a nuvem (a versão anterior ficou guardada no Drive).'); return 'ok'; }
            estadoNuvem('offline', 'cloud_off', 'A nuvem recusou o envio'); if (click) toast('A nuvem respondeu: ' + ((j2 && j2.erro) || 'erro'), 'erro'); return 'erro';
        }
        const j = await chamarNuvem('&v=2'); if (!mesmo()) return 'ok';
        if (j && j.erro === 'sem_acesso') return semAcesso(j);
        const N = lerRespostaNuvem(j); if (N.erro) { if (click) toast('A nuvem respondeu: ' + N.erro, 'erro'); estadoNuvem('offline', 'cloud_off', String(N.erro)); return 'erro'; }
        const C = N.dados, rev = N.rev, legado = rev === null;
        if (C) { const deOutro = C.usuarioNome ? C.usuarioNome !== eu.nome : (Array.isArray(C.usuarios) && C.usuarios.length > 0 && !C.usuarios.some(u => u.nome === eu.nome)); if (deOutro) { if (click) toast('Os dados da nuvem pertencem a outro usuário.', 'erro'); estadoNuvem('offline', 'cloud_off', 'Dados de outro usuário'); return 'erro'; } }
        const L = db, nuvemTem = !!C, baseRevEnvio = typeof rev === 'number' ? rev : undefined;
        const aposEnvio = (j2, baseNova, msgOk) => {
            if (j2 && j2.erro === 'sem_acesso') return semAcesso(j2);
            if (j2 && j2.ok === true) { registrarSync(j2.rev, db, baseNova, alteracoes === alt0); if (alteracoes !== alt0) syncRepetir = { forcePush: true, click: false }; if (j2.backup && !j2.backup.pulado) registrarResultadoBackup(j2.backup, false); if (click && msgOk) toast(msgOk); return 'ok'; }
            if (j2 && j2.erro === 'conflito' && tentativa < 3) return 'repetir';
            if (j2 && j2.erro === 'vazio_sobre_cheio') return 'vazio';
            estadoNuvem('offline', 'cloud_off', 'A nuvem recusou o envio'); if (click) toast('A nuvem respondeu: ' + ((j2 && j2.erro) || 'erro'), 'erro'); return 'erro';
        };
        const adotar = async motivo => {
            try { await criarSnapshot('Antes de baixar da nuvem'); } catch (e) {}
            trocarDataset(C); const n = sanearDataset(db); try { gravarRoot(); } catch (e) {}
            carregarSelectsGerais(); atualizarTelaAtual(); registrarSync(rev, db, fotografiaBase(C), true); if (n > 0) salvarDB();
            const r = resumoDataset(db); if (motivo === 'novo') toast(`✅ Seus dados foram baixados da nuvem: ${r.d} lançamentos e ${r.p} recebimentos.`); else if (motivo === 'outro') toast('🔄 Dados atualizados com as alterações feitas em outro aparelho.'); else if (click) toast('Sua aba foi baixada da nuvem!');
            return 'ok';
        };
        const combinarEEnviar = async () => {
            try { await criarSnapshot('Antes de combinar com a nuvem'); } catch (e) {}
            const m = mesclarDatasets(L, C, lerBase()); trocarDataset(m.dados); sanearDataset(db); try { gravarRoot(); } catch (e) {} carregarSelectsGerais(); atualizarTelaAtual();
            const baseNova = fotografiaBase(db), j2 = await enviarParaNuvem(baseRevEnvio, false); if (!mesmo()) return 'ok';
            const res = aposEnvio(j2, baseNova, null); if (res === 'ok') { const n = m.novosLocais.despesas + m.novosLocais.pagamentos; toast(n ? `🔀 Dados deste aparelho e da nuvem combinados: ${n} item(ns) daqui foram preservados.` : '🔀 Dados deste aparelho e da nuvem combinados.'); } return res;
        };
        const enviarLocal = async (forcarServidor, msgOk) => { const baseNova = fotografiaBase(db), j2 = await enviarParaNuvem(baseRevEnvio, forcarServidor); if (!mesmo()) return 'ok'; return aposEnvio(j2, baseNova, msgOk); };
        let res;
        if (!nuvemTem) { // A) a nuvem ainda não tem nada seu
            res = await enviarLocal(false, 'Sua aba foi enviada para a nuvem!'); // cria a aba (mesmo de usuário novo, só com o cadastro inicial)
        } else if (!temMovimento(L) && temMovimento(C) && !(baixou && pendente && !legado && rev === revLocal)) { // B1) este aparelho está vazio e a nuvem não: NUNCA envia o vazio, baixa
            res = await adotar(baixou ? 'outro' : 'novo');
        } else if (!baixou) { // B2) primeira vez neste aparelho: nada se perde
            if (mesmosIds(L, C) && listasIguais(L, C)) { registrarSync(rev, C, null, true); res = 'ok'; if (click) toast('✔ Este aparelho e a nuvem já estavam iguais.'); } else res = await combinarEEnviar();
        } else if (legado) { // B3) script do Google ainda não atualizado: segue o jeito antigo, com a trava de "vazio"
            if (pendente || forcePush) res = await enviarLocal(false, 'Sua aba foi enviada para a nuvem!');
            else if (C.despesas.length > L.despesas.length || click) { if (click && pendente && !confirm('Você tem alterações neste aparelho que ainda não foram enviadas. Baixar da nuvem vai SUBSTITUIR essas alterações. Continuar?')) res = 'ok'; else res = await adotar('manual'); } else { estadoNuvem('synced', 'cloud_done', 'Sincronizado'); res = 'ok'; }
        } else if (rev === revLocal) { // B4) estamos na mesma revisão da nuvem
            if (pendente || forcePush) res = await enviarLocal(!temMovimento(L) && temMovimento(C), 'Sua aba foi enviada para a nuvem!');
            else { registrarSync(rev, db, lerBase() || null, false); res = 'ok'; if (click) toast(`✔ Tudo em dia: este aparelho e a nuvem estão iguais (${resumoDataset(db).d} lançamentos).`); }
        } else { // B5) outro aparelho gravou depois da nossa última sincronização
            if (!pendente && !forcePush) res = await adotar('outro'); else res = await combinarEEnviar();
        }
        if (res === 'repetir') return reconciliar(true, click, tentativa + 1);
        if (res === 'vazio') { await adotar('novo'); alert('A nuvem recusou o envio de um banco VAZIO por cima dos seus dados. Seus dados foram baixados de volta; nada foi perdido.'); return 'ok'; }
        return res;
    }
    // Baixar a nuvem POR CIMA deste aparelho (pedido explícito, com confirmação e ponto de restauração)
    async function baixarSubstituindo() {
        if (!currentUser) return; if (!urlNuvem() || !navigator.onLine) return toast('Sem nuvem ou sem internet.', 'erro');
        let N; try { N = lerRespostaNuvem(await chamarNuvem('&v=2')); } catch (e) { return toast('Não consegui falar com a nuvem.', 'erro'); }
        if (N.erro) return toast('A nuvem respondeu: ' + N.erro, 'erro'); if (!N.dados) return toast('A nuvem ainda não tem dados seus.', 'erro');
        const rl = resumoDataset(db), rc = resumoDataset(N.dados);
        if (!confirm(`Isto SUBSTITUI os dados deste aparelho pelos da nuvem.\n\nNuvem: ${rc.d} lançamentos e ${rc.p} recebimentos\nEste aparelho: ${rl.d} lançamentos e ${rl.p} recebimentos\n\nUm ponto de restauração é guardado antes. Continuar?`)) return;
        try { await criarSnapshot('Antes de baixar da nuvem'); } catch (e) {}
        trocarDataset(N.dados); const n = sanearDataset(db); try { gravarRoot(); } catch (e) {} carregarSelectsGerais(); atualizarTelaAtual(); registrarSync(N.rev, db, fotografiaBase(N.dados), true); if (n > 0) salvarDB(); toast('Sua aba foi baixada da nuvem!');
    }
    function atualizarStatusDados() {
        const el = document.getElementById('status-dados'); if (!el || !currentUser) return; const r = resumoDataset(db); let sy = null; try { sy = JSON.parse(localStorage.getItem(chSync())); } catch (e) {}
        const pend = localStorage.getItem(chavePendente()) === '1'; let h = `📱 <strong>Este aparelho:</strong> ${r.d} lançamentos · ${r.p} recebimentos · ${r.pe} pessoas · ${r.ca} cartões`;
        if (!urlNuvem()) h += '<br>☁️ Nuvem não configurada: os dados ficam só neste aparelho. Faça backups.';
        else if (sy) h += `<br>☁️ <strong>Nuvem (última sincronização):</strong> ${sy.nuvem.d} lançamentos · ${sy.nuvem.p} recebimentos${sy.rev !== null ? ' · revisão ' + sy.rev : ''}<br>🕒 ${fmtSnap(sy.ts)} · ${pend ? '<span style="color:var(--primary);">há alterações ainda não enviadas</span>' : '✔ tudo enviado'}`;
        else h += '<br>☁️ Ainda não sincronizado neste aparelho.';
        el.innerHTML = h;
    }
    async function conferirNuvem() {
        if (!currentUser) return; if (!urlNuvem() || !navigator.onLine) return toast('Sem nuvem ou sem internet.', 'erro');
        let so; try { so = await chamarNuvem('&soRev=1'); } catch (e) { return toast('Não consegui falar com a nuvem.', 'erro'); }
        if (so && so.erro === 'sem_acesso') return tratarSemAcesso(so.motivo, true); if (!so || so.erro) return toast('A nuvem respondeu: ' + ((so && so.erro) || 'erro'), 'erro');
        const r = resumoDataset(db), pend = localStorage.getItem(chavePendente()) === '1', rv = parseInt(localStorage.getItem(chRev())) || 0, iguais = so.d === r.d && so.p === r.p;
        const msg = pend ? `⚠️ Há alterações deste aparelho ainda não enviadas. Toque em SINCRONIZAR AGORA.` : (typeof so.rev === 'number' && so.rev !== rv) ? `🔄 Outro aparelho alterou os dados (nuvem: ${so.d} lançamentos e ${so.p} recebimentos). Toque em SINCRONIZAR AGORA para trazer.` : iguais ? `✔ Tudo igual: este aparelho e a nuvem têm os mesmos ${r.d} lançamentos e ${r.p} recebimentos.` : `⚠️ Diferença: aqui ${r.d} lançamentos e ${r.p} recebimentos; na nuvem ${so.d} e ${so.p}. Toque em SINCRONIZAR AGORA.`;
        const el = document.getElementById('resultado-conferencia'); if (el) el.textContent = msg; toast(iguais && !pend ? '✔ Tudo igual' : 'Veja o resultado da conferência', iguais && !pend ? 'ok' : 'erro');
    }
    async function carregarBackupsDrive() {
        const box = document.getElementById('lista-backups-drive'); if (!box) return; if (!urlNuvem() || !navigator.onLine) { box.textContent = 'Sem nuvem ou sem internet.'; return; } box.textContent = 'Carregando…';
        let j; try { j = await nuvemPost({ ...authAtual(), acao: 'listar_backups' }); } catch (e) { box.textContent = 'Não consegui falar com a nuvem.'; return; }
        if (!j || !j.ok) { box.textContent = 'Não foi possível listar: ' + ((j && j.erro) || 'erro'); return; }
        box.innerHTML = j.backups.length ? j.backups.map(b => `<div class="aj-linha" style="cursor:default; gap:8px;"><span style="font-size:0.72rem; line-height:1.3;">${b.quando ? fmtSnap(b.quando) : ''} · ${b.tipo === 'antes' ? '🛟 cópia antes de reduzir' : 'diário'}<br><span style="color:var(--text-light);">${escHtml(b.arquivo)} · ${Math.round((b.bytes || 0) / 1024)} KB</span></span><button class="btn-small" style="color:var(--primary);" onclick="restaurarBackupDrive('${escHtml(b.arquivo)}')">RESTAURAR</button></div>`).join('') : 'Nenhum backup ainda.';
    }
    async function restaurarBackupDrive(arq) {
        let j; try { j = await nuvemPost({ ...authAtual(), acao: 'baixar_backup', arquivo: arq }); } catch (e) { return toast('Não consegui falar com a nuvem.', 'erro'); }
        if (!j || !j.ok || !j.dados) return toast('Não consegui baixar este backup.', 'erro');
        const ds = normalizarDataset(j.dados), r = resumoDataset(ds);
        if (!confirm(`Restaurar "${arq}"?\n\nEle tem ${r.d} lançamentos e ${r.p} recebimentos. Hoje este aparelho tem ${db.despesas.length} e ${db.pagamentos.length}.\n\nOs dados atuais ficam guardados num ponto de restauração e a nuvem também guarda uma cópia antes de ser substituída.`)) return;
        try { await criarSnapshot('Antes de restaurar backup do Drive'); } catch (e) {}
        trocarDataset(ds); sanearDataset(db); salvarDB(); localStorage.setItem(chForcar(), '1'); carregarSelectsGerais(); atualizarTelaAtual(); sincronizarManual(true, true); toast('✅ Backup restaurado.');
    }
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && currentUser) sincronizarManual(false, false); });
    setInterval(() => { if (document.visibilityState === 'visible' && currentUser) sincronizarManual(false, false); }, 180000);
    function prepararOverlaySync() { if (currentUser && urlNuvem() && localStorage.getItem(chBaixou()) !== '1' && !temConteudo(db)) mostrarOverlaySync(); } // aparelho novo: aguarda os dados da nuvem antes de usar

    function tratarSemAcesso(motivo, avisar) {
        const icon = document.getElementById('cloud-status-icon');
        const msgs = {
            credenciais: 'Seu PIN neste aparelho não confere com o cadastro central (foi trocado em outro aparelho, ou você ainda não foi registrado pelo administrador). Saia e entre de novo com o PIN atual.',
            bloqueado: 'Muitas tentativas erradas: a nuvem bloqueou o acesso por 15 minutos.',
            desativado: 'Seu acesso foi desativado pelo administrador.'
        };
        icon.innerText = 'lock'; icon.classList.remove('synced', 'offline', 'sem-nuvem'); icon.classList.add('sem-acesso'); icon.title = msgs[motivo] || 'Sem acesso à nuvem';
        if (motivo === 'desativado') { currentUser.ativo = false; try { gravarRoot(); } catch (e) {} toast(msgs.desativado, 'erro'); setTimeout(() => fazerLogout(), 800); return; }
        if (avisar) toast(msgs[motivo] || 'Sem acesso à nuvem.', 'erro');
    }

    // Navegação mensal independente para Visão e Extrato. Mantém os selects
    // originais como fonte do filtro, sem compartilhar estado entre as telas.
    const gcMesFiltro = { dash: null, extrato: null };
    function gcFormatarMesFiltro(ym) {
        const [ano, mes] = ym.split('-').map(Number);
        const nomes = ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
        return `${nomes[mes-1]}/${String(ano).slice(-2)}`;
    }
    function gcMesYM(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`; }
    function gcDefinirMesFiltro(tipo, ym, executar=true) {
        const id = tipo === 'dash' ? 'dash-filtro-global' : 'extrato-filtro-global';
        const select = document.getElementById(id); if (!select) return;
        gcMesFiltro[tipo] = ym;
        let opt = Array.from(select.options).find(o => o.value === `MES:${ym}`);
        if (!opt) { opt = document.createElement('option'); opt.value = `MES:${ym}`; opt.textContent = gcFormatarMesFiltro(ym); select.appendChild(opt); }
        select.value = `MES:${ym}`;
        const label = document.getElementById(tipo === 'dash' ? 'dash-month-label' : 'extrato-month-label');
        if (label) label.textContent = gcFormatarMesFiltro(ym);
        if (executar) { if (tipo === 'dash') mudouFiltroDash(); else mudouFiltroExtrato(); }
    }
    function navegarMesFiltro(tipo, deslocamento) {
        let atual = gcMesFiltro[tipo];
        if (!atual) { const hj = new Date(); atual = gcMesYM(new Date(hj.getFullYear(), hj.getMonth(), 1)); }
        const [a,m] = atual.split('-').map(Number);
        const proximo = new Date(a, m - 1 + deslocamento, 1);
        gcDefinirMesFiltro(tipo, gcMesYM(proximo), true);
    }
    function abrirPeriodoFiltro(tipo) {
        const id = tipo === 'dash' ? 'dash-filtro-global' : 'extrato-filtro-global';
        const select = document.getElementById(id); if (!select) return;
        select.value = 'PERSONALIZADO';
        if (tipo === 'dash') mudouFiltroDash(); else mudouFiltroExtrato();
    }

    /* ================= SELECTS GERAIS ================= */
    function montarFiltrosGlobais() {
        const agora = new Date();
        // Visão: mostra o mês/ano real no seletor, sem os rótulos relativos
        // "MÊS ATUAL", "MÊS ANTERIOR" ou "MÊS SEGUINTE". Os valores internos
        // permanecem iguais para preservar os filtros e os cálculos existentes.
        const rotuloMesVisao = (deslocamento) => {
            const d = new Date(agora.getFullYear(), agora.getMonth() + deslocamento, 1);
            const meses = ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
            return `${meses[d.getMonth()]}/${String(d.getFullYear()).slice(-2)}`;
        };
        const opcoesVisao = `<option value="MES_ATUAL">${rotuloMesVisao(0)}</option><option value="MES_ANTERIOR">${rotuloMesVisao(-1)}</option><option value="MES_SEGUINTE">${rotuloMesVisao(1)}</option><option value="ULTIMOS_3">ÚLTIMOS 3 MESES</option><option value="ANO_ATUAL">ESTE ANO</option><option value="TUDO">TUDO</option><option value="PERSONALIZADO">PERSONALIZAR DATAS</option>`;
        const rotuloMesExtrato = (deslocamento) => {
            const d = new Date(agora.getFullYear(), agora.getMonth() + deslocamento, 1);
            const meses = ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
            return `${meses[d.getMonth()]}/${String(d.getFullYear()).slice(-2)}`;
        };
        const opcoesExtrato = `<option value="MES_ATUAL">${rotuloMesExtrato(0)}</option><option value="MES_ANTERIOR">${rotuloMesExtrato(-1)}</option><option value="MES_SEGUINTE">${rotuloMesExtrato(1)}</option><option value="ULTIMOS_3">ÚLTIMOS 3 MESES</option><option value="ANO_ATUAL">ESTE ANO</option><option value="TUDO">TUDO</option><option value="PERSONALIZADO">PERSONALIZAR DATAS</option>`;
        document.getElementById('dash-filtro-global').innerHTML = opcoesVisao;
        document.getElementById('extrato-filtro-global').innerHTML = opcoesExtrato;
        const periodoPadrao = new Date().getDate() <= 10 ? 'MES_ANTERIOR' : 'MES_ATUAL'; // até o dia 10 o foco ainda é o mês que fechou; é só escolher o mês atual se quiser
        document.getElementById('dash-filtro-global').value = periodoPadrao; document.getElementById('extrato-filtro-global').value = periodoPadrao;
        let hj = new Date();
        const mesInicial = new Date(hj.getFullYear(), hj.getMonth() + (periodoPadrao === 'MES_ANTERIOR' ? -1 : 0), 1);
        const ymInicial = gcMesYM(mesInicial);
        gcDefinirMesFiltro('dash', ymInicial, false); gcDefinirMesFiltro('extrato', ymInicial, false);
        document.getElementById('cal-seletor-mes').value = `${hj.getFullYear()}-${String(hj.getMonth()+1).padStart(2,'0')}`;
    }

    function carregarSelectsGerais() {
        let pAtivas = (db.pessoas||[]).filter(p => !(db.pessoasInativas||[]).includes(p)).sort();
        let cAtivos = (db.cartoes||[]).filter(c => !(db.cartoesInativos||[]).includes(c.nome||c)).sort((a,b)=>(a.nome||a).localeCompare(b.nome||b));
        let catAtivas = (db.categorias||[]).filter(c => !(db.categoriasInativas||[]).includes(c)).sort();

        // Pessoas
        let pSelect = `<option value="" disabled selected>SELECIONE...</option>`;
        pAtivas.forEach(p => pSelect += `<option value="${p}">${p}</option>`);
        const vCal = document.getElementById('cal-filtro-pessoa').value, vExt = document.getElementById('extrato-pessoa').value;
        // Filtros NÃO levam a opção "SELECIONE..." (ela deixava o valor vazio e escondia tudo)
        const optsFiltro = `<option value="TODOS">TODAS AS PESSOAS</option>` + pAtivas.map(p => `<option value="${p}">${p}</option>`).join('');
        document.getElementById('cal-filtro-pessoa').innerHTML = optsFiltro;
        document.getElementById('extrato-pessoa').innerHTML = optsFiltro;
        // mantém a pessoa escolhida quando a lista é recarregada (ex.: ao tocar num cartão)
        if (vCal && pAtivas.includes(vCal)) document.getElementById('cal-filtro-pessoa').value = vCal;
        if (vExt && pAtivas.includes(vExt)) document.getElementById('extrato-pessoa').value = vExt;
        document.querySelectorAll('.pessoa-lanc, #pag-pessoa, #emp-pessoa, #edit-pessoa, #parc-pessoa, #transf-de, #transf-para, #adm-login-pessoa').forEach(el => el.innerHTML = pSelect);

        // Cartões
        let cSelect = `<option value="" disabled selected>SELECIONE...</option>`;
        cAtivos.forEach(c => { let n = c.nome||c; cSelect += `<option value="${n}">${n}</option>`; });
        document.getElementById('cartao').innerHTML = cSelect; document.getElementById('edit-cartao').innerHTML = cSelect;
        
        let chipsHtmlExt = '', chipsHtmlCal = '';
        cAtivos.forEach(c => {
            let n = c.nome||c;
            let actExt = cartoesSelExt.includes(n) || cartoesSelExt.length === 0 ? 'active' : '';
            let actCal = cartoesSelCal.includes(n) || cartoesSelCal.length === 0 ? 'active' : '';
            chipsHtmlExt += `<div class="chip-filtro ${actExt}" onclick="toggleChip('${n}')">${n}</div>`;
            chipsHtmlCal += `<div class="chip-filtro ${actCal}" onclick="toggleChipCal('${n}')">${n}</div>`;
        });
        const chipsExtrato = document.getElementById('ext-cartoes-chips');
        const chipsCalendario = document.getElementById('cal-cartoes-chips');
        if (chipsExtrato) chipsExtrato.innerHTML = chipsHtmlExt;
        if (chipsCalendario) chipsCalendario.innerHTML = chipsHtmlCal;

        // Categorias
        let catSelect = `<option value="" disabled selected>SELECIONE...</option>`;
        catAtivas.forEach(c => catSelect += `<option value="${c}">${c}</option>`);
        document.getElementById('categoria-compra').innerHTML = catSelect; document.getElementById('edit-cat').innerHTML = catSelect;

        // Tabelas Cadastros
        carregarEdicaoCartoes(); carregarEdicaoCategorias(); carregarEdicaoPessoasSimples(); 
        preencherListasCorrecao();
    }

    function toggleChip(nome) {
        if(cartoesSelExt.includes(nome)) cartoesSelExt = cartoesSelExt.filter(n => n !== nome);
        else cartoesSelExt.push(nome);
        carregarSelectsGerais();
        renderizarExtrato();
    }
    function toggleChipCal(nome) {
        if(cartoesSelCal.includes(nome)) cartoesSelCal = cartoesSelCal.filter(n => n !== nome);
        else cartoesSelCal.push(nome);
        carregarSelectsGerais();
        renderizarCalendario();
    }

    function mudarTela(id, titulo) {
        telaAtualId = id;
        document.querySelectorAll('.tela').forEach(t => t.style.display = 'none');
        document.getElementById('tela-' + id).style.display = 'block';
        document.getElementById('page-title').innerText = titulo;
        document.querySelectorAll('.dock-item').forEach(el => el.classList.remove('active-icon'));
        if(document.getElementById('icon-' + id)) document.getElementById('icon-' + id).classList.add('active-icon');
        document.getElementById('btn-ajuste').classList.toggle('ativo', id === 'config');
        
        if(id === 'dashboard') atualizarSaldos();
        if(id === 'analises') gc30RenderAnalises();
        if(id === 'calendario') renderizarCalendario();
        if(id === 'extrato') renderizarExtrato();
        if(id === 'config') { renderizarListaParcelamentos(); renderizarListaTransferencia(); carregarAjusteForm(); carregarPerfilForm(); carregarSnapshotsLista(); atualizarCardVersao(); if (ehAdminEfetivo()) carregarConfigAdmin(); atualizarStatusBackup(); atualizarStatusDados(); }
    }

    /* ================= CÁLCULOS E DASHBOARD ================= */
    function getFiltroRange(idSelect, idIni, idFim) {
        let val = document.getElementById(idSelect).value;
        let hj = new Date(); let y = hj.getFullYear(); let m = hj.getMonth() + 1; let pad = n => String(n).padStart(2,'0');
        if (val === 'TUDO') return null;
        const mesLivre = /^MES:(\d{4})-(\d{2})$/.exec(val);
        if (mesLivre) { const ano = Number(mesLivre[1]), mes = Number(mesLivre[2]); const ultimoDia = new Date(ano, mes, 0).getDate(); return { ini: `${mesLivre[1]}-${mesLivre[2]}-01`, fim: `${mesLivre[1]}-${mesLivre[2]}-${String(ultimoDia).padStart(2,'0')}` }; }
        if (val === 'PERSONALIZADO') {
            let i = document.getElementById(idIni).value; let f = document.getElementById(idFim).value;
            if(i && !f) f = i; if(!i && f) i = f;
            if(i && f) return { ini: i, fim: f }; return null;
        }
        if (val === 'MES_ATUAL') return { ini: `${y}-${pad(m)}-01`, fim: `${y}-${pad(m)}-31` };
        if (val === 'MES_SEGUINTE') { let mS = m + 1, yS = y; if (mS === 13) { mS = 1; yS++; } return { ini: `${yS}-${pad(mS)}-01`, fim: `${yS}-${pad(mS)}-31` }; }
        if (val === 'MES_ANTERIOR') { let mA = m - 1; let yA = y; if(mA === 0) { mA = 12; yA--; } return { ini: `${yA}-${pad(mA)}-01`, fim: `${yA}-${pad(mA)}-31` }; }
        if (val === 'ULTIMOS_3') { let mA = m - 2; let yA = y; if(mA <= 0) { mA += 12; yA--; } return { ini: `${yA}-${pad(mA)}-01`, fim: `${y}-${pad(m)}-31` }; }
        if (val === 'ANO_ATUAL') return { ini: `${y}-01-01`, fim: `${y}-12-31` };
        return null;
    }

    function calcularDataVirtual(d) {
        if (d.cartao) { 
            let c = db.cartoes.find(x => (x.nome||x) === d.cartao); let venc = c && c.vencimento ? c.vencimento : 10;
            return d.dataRef + "-" + String(venc).padStart(2, '0');
        } else {
            let ref = d.dataRef || (d.data ? d.data.substring(0,7) : ""); return ref ? ref + "-01" : d.data; 
        }
    }

    function dentroDoPeriodo(obj, range) {
        if (!range) return true;
        let dataStr = calcularDataVirtual(obj); return dataStr >= range.ini && dataStr <= range.fim;
    }

    // Acordo com juros. VENCIMENTO = o dia da "Data Inicial" no mês da parcela. PRAZO sem juros: 30, 60, 90... dias contam como 1, 2, 3 MESES
    // (14/08 + 30 dias = 14/09); outros valores, em dias corridos. Os juros começam no fim do prazo e, a cada período COMPLETO, somam o acréscimo.
    // Ex.: data 14/08, prazo 30, a cada 7 dias +R$ 30: juros a partir de 14/09; 1º acréscimo em 21/09, 2º em 28/09... (7 períodos até 08/11).
    // Os juros param quando o acordo é marcado como PAGO (pagoEm).
    function fimDoPrazo(venc, tol) {
        if (tol > 0 && tol % 30 === 0) { const y = venc.getFullYear(), m = venc.getMonth() + tol / 30, ult = new Date(y, m + 1, 0).getDate(); return new Date(y, m, Math.min(venc.getDate(), ult)); }
        return new Date(venc.getFullYear(), venc.getMonth(), venc.getDate() + tol);
    }
    const fmtDMA = d => `${pushPad(d.getDate())}/${pushPad(d.getMonth() + 1)}/${d.getFullYear()}`;
    function jurosEmprestimo(d, ate) {
        const ref = d.dataRefOrig || d.dataRef, r = d.jurosRegra;
        let fim = ate || new Date(); if (d.pagoEm) { const [pa, pm, pd] = d.pagoEm.split('-').map(Number); fim = new Date(pa, pm - 1, pd); }
        const [a, m] = ref.split('-').map(Number), diaVenc = parseInt(String(d.dataCompra || '').split('-')[2]) || 10;
        const venc = new Date(a, m - 1, Math.min(diaVenc, new Date(a, m, 0).getDate())), ciclo = Math.max(1, parseInt(r.ciclo) || 7), tol = parseInt(r.tolerancia) || 0, inicio = fimDoPrazo(venc, tol);
        const hojeD = new Date(fim.getFullYear(), fim.getMonth(), fim.getDate()), dias = Math.round((hojeD - venc) / 86400000), diasJuros = Math.round((hojeD - inicio) / 86400000);
        const ciclos = diasJuros >= ciclo ? Math.floor(diasJuros / ciclo) : 0, unit = r.tipo === 'val' ? r.valor : d.valor * (r.valor / 100);
        return { venc, inicio, dias, diasJuros, ciclos, unit, acc: unit * ciclos, proximo: d.pagoEm ? null : new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate() + (ciclos + 1) * ciclo) };
    }
    function getValorAjustadoEmprestimo(d) { return (!d.isEmprestimo || !d.jurosRegra) ? d.valor : d.valor + jurosEmprestimo(d).acc; }
    // Parcela de acordo com juros, vencida e NÃO paga (de set/26 em diante): passa para o mês atual, guardando o mês de origem
    function rolarAcordosEmAberto() {
        const ag = new Date(), mesAtual = `${ag.getFullYear()}-${pushPad(ag.getMonth() + 1)}`; let n = 0;
        db.despesas.forEach(d => {
            if (!d.isEmprestimo || d.pagoEm) return;
            if ((d.dataRefOrig || d.dataRef) < '2026-09' && !d.jurosRegra) return; // acordo SEM juros de antes de set/26 ninguém mexe
            if (d.dataRef < mesAtual) { if (!d.dataRefOrig) d.dataRefOrig = d.dataRef; d.dataRef = mesAtual; n++; }
        });
        if (n) salvarDB(); return n;
    }
    function manutencaoDiaria() {
        if (!currentUser) return; const hoje = pushHoje(new Date()); if (localStorage.getItem('gc_manut_' + currentUser.id) === hoje) return;
        localStorage.setItem('gc_manut_' + currentUser.id, hoje); const n = rolarAcordosEmAberto();
        if (n) { atualizarTelaAtual(); toast(`↻ ${n} parcela(s) de acordo em aberto passaram para este mês.`); sincronizarManual(true); }
    }
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') manutencaoDiaria(); });
    // Janela de edição: marcar o acordo como pago (os juros param na data do pagamento) e, se quiser, já lançar o recebimento
    // A conta dos juros, passo a passo (para conferir de cabeça)
    function detalheJuros(d) {
        const r = d.jurosRegra, j = jurosEmprestimo(d), un = r.tipo === 'val' ? brl(r.valor) : r.valor + '% da parcela', tol = parseInt(r.tolerancia) || 0;
        const ate = d.pagoEm ? 'até o pagamento' : 'até hoje';
        return `vencimento ${fmtDMA(j.venc)} · prazo sem juros ${tol} dia(s) → juros a partir de ${fmtDMA(j.inicio)} · ${j.diasJuros > 0 ? j.diasJuros + ' dia(s) de juros ' + ate : 'ainda sem juros'} → ${j.ciclos} período(s) completo(s) de ${r.ciclo} dias × ${un} = ${brl(j.acc)}`;
    }
    function prepararBoxAcordo(id, tipo) {
        const box = document.getElementById('box-edit-acordo'); if (!box) return;
        const d = tipo === 'desp' ? db.despesas.find(x => x.id === id) : null;
        if (!d || !d.isEmprestimo) { box.style.display = 'none'; return; }
        box.style.display = 'block'; const total = getValorAjustadoEmprestimo(d), juros = total - d.valor, g = x => document.getElementById(x), fmt = iso => iso.split('-').reverse().join('/');
        const comJuros = !!d.jurosRegra, parte = comJuros ? ` (principal ${brl(d.valor)} + juros ${brl(juros)})` : '', info = comJuros ? jurosEmprestimo(d) : null, r = d.jurosRegra || {};
        g('edit-j-dias').value = comJuros ? (parseInt(r.tolerancia) || 0) : 0; g('edit-j-ciclo').value = comJuros ? (r.ciclo || 7) : 7; g('edit-j-valor').value = comJuros ? r.valor : ''; g('edit-j-tipo').value = comJuros ? (r.tipo || 'val') : 'val'; g('edit-j-todas').checked = true;
        const conta = comJuros ? `<br><span style="color:var(--text-light);">${detalheJuros(d)}</span>` : '';
        if (d.pagoEm) { g('edit-acordo-status').innerHTML = `✔ <strong>Pago em ${fmt(d.pagoEm)}.</strong> Valor final ${brl(total)}${parte}.${comJuros ? ' Os juros pararam nessa data.' : ''}${conta}`; g('edit-acordo-linha-pagar').style.display = 'none'; g('btn-acordo-pagar').style.display = 'none'; g('btn-acordo-desfazer').style.display = 'block'; }
        else { g('edit-acordo-status').innerHTML = `<strong>Em aberto.</strong> Hoje: ${brl(total)}${parte}.` + (comJuros && info.proximo ? ` Próximo acréscimo: +${brl(info.unit)} em ${fmtDM(info.proximo)}.` : '') + ' A parcela passa de um mês para o outro até ser paga.' + (d.dataRefOrig && d.dataRefOrig !== d.dataRef ? ` Venceu em ${formatarMesAno(d.dataRefOrig)}.` : '') + conta; g('edit-acordo-linha-pagar').style.display = 'flex'; g('btn-acordo-pagar').style.display = 'block'; g('btn-acordo-desfazer').style.display = 'none'; g('edit-acordo-data').value = getLocalToday(); }
    }
    // Corrige as regras de juros de um acordo que já existe (uma parcela ou todas as que ainda estão em aberto)
    function salvarJurosAcordo() {
        const g = x => document.getElementById(x), id = parseInt(g('edit-id').value), d = db.despesas.find(x => x.id === id); if (!d || !d.isEmprestimo) return;
        const v = parseFloat(g('edit-j-valor').value) || 0, dias = parseInt(g('edit-j-dias').value), ciclo = parseInt(g('edit-j-ciclo').value); let regra = null;
        if (v > 0) { if (!(ciclo > 0)) return toast('Informe de quantos em quantos dias o acréscimo se repete.', 'erro'); regra = { tolerancia: (isNaN(dias) || dias < 0) ? 0 : dias, ciclo, tipo: g('edit-j-tipo').value, valor: v }; }
        const alvo = g('edit-j-todas').checked && d.emprestimoId ? db.despesas.filter(x => x.emprestimoId === d.emprestimoId && !x.pagoEm) : [d];
        alvo.forEach(x => { x.jurosRegra = regra ? Object.assign({}, regra) : null; });
        salvarDB(); atualizarTelaAtual(); prepararBoxAcordo(id, 'desp'); sincronizarManual(true);
        toast(regra ? `✅ Regras de juros salvas em ${alvo.length} parcela(s).` : `Juros removidos de ${alvo.length} parcela(s).`);
    }
    function marcarAcordoPago() {
        const id = parseInt(document.getElementById('edit-id').value), d = db.despesas.find(x => x.id === id); if (!d) return;
        const data = document.getElementById('edit-acordo-data').value || getLocalToday();
        d.pagoEm = data; const total = Math.round(getValorAjustadoEmprestimo(d) * 100) / 100; // com os juros até a data do pagamento
        if (document.getElementById('edit-acordo-recebimento').checked) db.pagamentos.push({ id: Date.now(), desc: 'Acordo pago: ' + (d.desc || ''), pessoa: d.pessoa, valor: total, data, dataRef: data.substring(0, 7), comprovante: null, isAssinatura: false, assinaturaId: null, acordoPagoId: d.id });
        salvarDB(); fecharModais(); atualizarTelaAtual(); sincronizarManual(true); toast('✅ Acordo pago em ' + data.split('-').reverse().join('/') + ': os juros pararam em ' + brl(total) + '.');
    }
    function desfazerAcordoPago() {
        const id = parseInt(document.getElementById('edit-id').value), d = db.despesas.find(x => x.id === id); if (!d) return;
        if (!confirm('Desfazer o pagamento? Os juros voltam a correr e o recebimento lançado junto será apagado.')) return;
        delete d.pagoEm; db.pagamentos = db.pagamentos.filter(p => p.acordoPagoId !== d.id); rolarAcordosEmAberto();
        salvarDB(); fecharModais(); atualizarTelaAtual(); sincronizarManual(true); toast('Pagamento desfeito.');
    }

    function formatarInfoItem(d, isPag = false) {
        let cat = (d.categoria) ? `<div class="cat-badge">${d.categoria}</div>` : '';
        let badgeP = ''; let descLimp = d.desc || 'Recebimento';
        if (d.isAssinatura) badgeP = `<div class="parc-badge" style="background: #3b82f6;">🔁 MENSAL</div>`;
        else if (d.isEmprestimo) badgeP = `<div class="parc-badge" style="background: var(--primary); color: #000;">💲</div>`;
        else {
            let matchParc = descLimp.match(/\((\d+)\/(\d+)\)/);
            if(matchParc) {
                let isLast = matchParc[1] === matchParc[2]; let style = isLast ? 'background: var(--success); color: #fff;' : '';
                badgeP = `<div class="parc-badge" style="${style}">${matchParc[1]}/${matchParc[2]}</div>`;
                descLimp = descLimp.replace(/\(\d+\/\d+\)/, '').trim();
            }
        }
        if (d.isEmprestimo && d.dataRefOrig && d.dataRefOrig !== d.dataRef) badgeP += `<div class="parc-badge" style="background:#ef4444; color:#fff;" title="Venceu em ${formatarMesAno(d.dataRefOrig)}">↻ ${formatarMesAno(d.dataRefOrig)}</div>`;
        if (d.isEmprestimo && d.pagoEm) badgeP += `<div class="parc-badge" style="background: var(--success); color:#fff;">✔ PAGO</div>`;
        let txtD = d.dataCompra || d.data;
        let textData = txtD ? txtD.split('-').reverse().join('/') : '--/--/----';
        let compIcon = obterComprovante(d) ? `<span class="material-icons-outlined" style="font-size:0.8rem; color:var(--primary); margin-left:4px;">image</span>` : '';
        return { descLimp, badgeP, textData, cat, compIcon };
    }

    function mudouFiltroDash() { document.getElementById('dash-custom-dates').style.display = document.getElementById('dash-filtro-global').value === 'PERSONALIZADO' ? 'grid' : 'none'; atualizarSaldos(); }
    
    function atualizarSaldos() {
        let range = getFiltroRange('dash-filtro-global', 'dash-dt-ini', 'dash-dt-fim');
        let despesas = obterDespesasPermitidas().filter(d => dentroDoPeriodo(d, range));
        let pags = obterPagamentosPermitidos().filter(p => dentroDoPeriodo(p, range));

        let totD = despesas.reduce((s, d) => s + getValorAjustadoEmprestimo(d), 0);
        let totP = pags.reduce((s, p) => s + p.valor, 0);
        let saldo = totD - totP;
        
        document.getElementById('metric-despesas').innerText = brl(totD);
        document.getElementById('metric-pagamentos').innerText = brl(totP);
        document.getElementById('metric-saldo').innerText = brl(Math.abs(saldo));
        document.getElementById('metric-saldo').style.color = saldo > 0 ? 'var(--danger)' : 'var(--success)';

        let pessoasUnicas = [...new Set(despesas.map(d=>d.pessoa).concat(pags.map(p=>p.pessoa)))].filter(Boolean);
        let html = visaoDashboardAtual === 'pessoa' ? construirArvorePessoas(pessoasUnicas, despesas, pags) : construirArvoreCartoes(despesas);
        document.getElementById('lista-arvore-saldos').innerHTML = html || '<p style="color:var(--text-light); text-align:center;">Sem movimentos no período.</p>';
        }
    // Gráfico analítico interativo (v1.2):
    // - Sincronizado com a aba ativa (POR PESSOA prioriza filtro de pessoas + "Só Meus"; POR CARTÃO prioriza filtro de cartões).
    // - Alterna entre Distribuição por Categorias (com detalhamento por subcategoria e por pessoa/cartão) e Evolução de 6 Meses (3 anteriores + atual + 2 futuros).
    let catPessoas = new Set(), catCartoes = new Set();
    let graficoModo = 'categorias'; // 'categorias' | 'evolucao'
    let graficoMesSel = null;
    let graficoCatAberta = null;
    function alternarFiltroCat(tipo, nome) { const S = tipo === 'p' ? catPessoas : catCartoes; if (!nome) S.clear(); else if (S.has(nome)) S.delete(nome); else S.add(nome); atualizarSaldos(); }
    function alternarSoMeusGrafico(nomeMeu) {
        if (!nomeMeu) return;
        if (catPessoas.size === 1 && catPessoas.has(nomeMeu)) catPessoas.clear();
        else { catPessoas.clear(); catPessoas.add(nomeMeu); }
        atualizarSaldos();
    }
    function limparFiltrosGrafico() { catPessoas.clear(); catCartoes.clear(); atualizarSaldos(); }
    function alternarModoGrafico(modo) { graficoModo = modo === 'evolucao' ? 'evolucao' : 'categorias'; atualizarSaldos(); }
    function selecionarMesGrafico(ym) { graficoMesSel = ym; atualizarSaldos(); }
    function alternarDrillCategoria(el, cat) {
        const grupo = el.parentElement;
        const abriu = !grupo.classList.contains('aberto');
        grupo.classList.toggle('aberto', abriu);
        graficoCatAberta = abriu ? cat : null;
    }
    function renderizarGraficoCategorias(despesas) {
        const box = document.getElementById('grafico-categorias'); if (!box) return;
        const esconder = () => { box.style.display = 'none'; box.innerHTML = ''; };
        const cartaoDe = d => d.cartao || '💲 Acordo';
        const todasUteis = obterDespesasPermitidas().filter(d => getValorAjustadoEmprestimo(d) > 0);
        const uteis = despesas.filter(d => getValorAjustadoEmprestimo(d) > 0);
        const poolChips = graficoModo === 'evolucao' ? todasUteis : uteis;
        if (!poolChips.length) return esconder();

        const pessoas = [...new Set(poolChips.map(d => d.pessoa))].filter(Boolean).sort();
        const cartoes = [...new Set(poolChips.map(cartaoDe))].filter(Boolean).sort();
        [...catPessoas].forEach(p => { if (!pessoas.includes(p)) catPessoas.delete(p); });
        [...catCartoes].forEach(c => { if (!cartoes.includes(c)) catCartoes.delete(c); });
        if (pessoas.length > 1 && pessoas.every(p => catPessoas.has(p))) catPessoas.clear();
        if (cartoes.length > 1 && cartoes.every(c => catCartoes.has(c))) catCartoes.clear();

        const nomeUserNorm = currentUser && currentUser.nome ? String(currentUser.nome).trim().toUpperCase() : '';
        const meuNomeMatch = nomeUserNorm ? pessoas.find(p => String(p).trim().toUpperCase() === nomeUserNorm) : null;
        const soMeuAtivo = !!(meuNomeMatch && catPessoas.size === 1 && catPessoas.has(meuNomeMatch));

        const chip = (tipo, nome, rotulo, on, extraCls = '') => `<button type="button" class="gc-chip${on ? ' on' : ''}${extraCls ? ' ' + extraCls : ''}" data-n="${escHtml(nome)}" onclick="alternarFiltroCat('${tipo}', this.dataset.n)">${escHtml(rotulo)}</button>`;
        const chipSoMeu = meuNomeMatch
            ? `<button type="button" class="gc-chip meu${soMeuAtivo ? ' on' : ''}" data-m="${escHtml(meuNomeMatch)}" onclick="alternarSoMeusGrafico(this.dataset.m)">⭐ Só Meus</button>`
            : '';
        const rowPessoas = `<div class="gc-chips"><span class="gc-rot">Pessoas</span>${chip('p', '', 'Todas', !catPessoas.size)}${chipSoMeu}${pessoas.map(n => chip('p', n, '👤 ' + n, catPessoas.has(n))).join('')}</div>`;
        const rowCartoes = `<div class="gc-chips"><span class="gc-rot">Cartões</span>${chip('c', '', 'Todos', !catCartoes.size)}${cartoes.map(n => chip('c', n, (n === '💲 Acordo' ? '' : '💳 ') + n, catCartoes.has(n))).join('')}</div>`;
        const filtrosHtml = visaoDashboardAtual === 'cartao' ? (rowCartoes + rowPessoas) : (rowPessoas + rowCartoes);

        const temFiltroAtivo = catPessoas.size > 0 || catCartoes.size > 0;
        const resetBtn = temFiltroAtivo ? `<button type="button" class="gc-reset-link" onclick="limparFiltrosGrafico()">Limpar</button>` : '';
        const modeSwitch = `<div class="gc-mode-tabs">
            <button type="button" class="gc-mode-btn${graficoModo === 'categorias' ? ' active' : ''}" onclick="alternarModoGrafico('categorias')">📊 Categorias</button>
            <button type="button" class="gc-mode-btn${graficoModo === 'evolucao' ? ' active' : ''}" onclick="alternarModoGrafico('evolucao')">📈 6 Meses</button>
        </div>`;

        const filtraDim = d => (!catPessoas.size || catPessoas.has(d.pessoa)) && (!catCartoes.size || catCartoes.has(cartaoDe(d)));
        const rotulo = p => p < 1 ? '<1%' : Math.round(p) + '%', largura = p => Math.max(2, p).toFixed(1) + '%';
        const linha = (nome, v, tot, tip) => `<div class="gc-linha" title="${escHtml(tip)}: ${brl(v)}"><span class="gc-nome">${escHtml(nome)}</span><span class="gc-trilho"><span class="gc-barra" style="width:${largura(tot > 0 ? v / tot * 100 : 0)}"></span></span><span class="gc-pct">${rotulo(tot > 0 ? v / tot * 100 : 0)}</span><span class="gc-val">${brl(v)}</span></div>`;

        if (graficoModo === 'evolucao') {
            const hj = new Date();
            const mesAtual = `${hj.getFullYear()}-${pushPad(hj.getMonth() + 1)}`;
            const meses = [-3, -2, -1, 0, 1, 2].map(k => mesMais(mesAtual, k));
            if (!graficoMesSel || !meses.includes(graficoMesSel)) graficoMesSel = mesAtual;
            const baseEvo = todasUteis.filter(filtraDim);
            const series = meses.map(ym => {
                const dsMes = baseEvo.filter(d => d.dataRef === ym);
                const totalMes = somaDesp(dsMes);
                const parcMes = dsMes.filter(d => /\(\d+\/\d+\)/.test(String(d.desc || '')) || d.isEmprestimo).reduce((s, d) => s + getValorAjustadoEmprestimo(d), 0);
                const porCat = {};
                dsMes.forEach(d => { const c = d.categoria || 'Sem categoria'; porCat[c] = (porCat[c] || 0) + getValorAjustadoEmprestimo(d); });
                const topCat = Object.entries(porCat).sort((a, b) => b[1] - a[1])[0];
                return { ym, total: totalMes, parc: parcMes, avista: Math.max(0, totalMes - parcMes), qtd: dsMes.length, topCat };
            });
            const maxVal = Math.max(1, ...series.map(s => s.total));
            const total6m = series.reduce((s, x) => s + x.total, 0);
            const selObj = series.find(s => s.ym === graficoMesSel) || series[3];
            const fmtCurto = ym => {
                const nomes = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
                const [a, m] = ym.split('-').map(Number);
                return `${nomes[(m || 1) - 1]}/${String(a).slice(-2)}`;
            };
            const fmtK = v => v >= 1000 ? 'R$' + (v / 1000).toFixed(1).replace('.', ',') + 'k' : (v > 0 ? 'R$' + Math.round(v) : 'R$0');

            const colsHtml = series.map(s => {
                const hPct = s.total > 0 ? Math.max(6, Math.round((s.total / maxVal) * 100)) : 4;
                const cls = ['gc-evo-col', s.ym === mesAtual ? 'atual' : '', s.ym > mesAtual ? 'futuro' : '', s.ym === graficoMesSel ? 'sel' : ''].filter(Boolean).join(' ');
                const tag = s.ym === mesAtual ? 'Atual' : (s.ym > mesAtual ? 'Prev.' : '');
                return `<div class="${cls}" onclick="selecionarMesGrafico('${s.ym}')" title="${formatarMesAno(s.ym)}: ${brl(s.total)}">
                    <span class="gc-evo-val">${fmtK(s.total)}</span>
                    <div class="gc-evo-bar-wrap"><div class="gc-evo-bar" style="height:${hPct}%"></div></div>
                    <span class="gc-evo-mes">${fmtCurto(s.ym)}</span>
                    <span class="gc-evo-tag">${tag || '&nbsp;'}</span>
                </div>`;
            }).join('');

            const detHtml = `<div class="gc-evo-detalhe">
                <div><strong style="color:var(--text);">${formatarMesAno(selObj.ym)}</strong> · ${selObj.qtd} lanç. · <strong style="color:var(--primary);">${brl(selObj.total)}</strong></div>
                <div>${selObj.qtd ? `Parcelas/Acordos: <strong>${brl(selObj.parc)}</strong> · Maior: <strong>${escHtml(selObj.topCat[0])}</strong> (${brl(selObj.topCat[1])})` : 'Sem lançamentos neste mês'}</div>
            </div>`;

            box.style.display = 'block';
            box.innerHTML = `<div class="gc-card">
                <div class="gc-topo"><span class="gc-titulo">Evolução 6 Meses ${resetBtn}</span><div style="display:flex; align-items:center; gap:6px;"><span class="gc-total">${brl(total6m)}</span>${modeSwitch}</div></div>
                ${filtrosHtml}
                <div class="gc-evo-grid">${colsHtml}</div>
                ${detHtml}
            </div>`;
            return;
        }

        const base = uteis.filter(filtraDim);
        const soma = {}; let total = 0;
        base.forEach(d => { const c = d.categoria || 'Sem categoria'; (soma[c] = soma[c] || []).push(d); total += getValorAjustadoEmprestimo(d); });
        let itens = Object.keys(soma).map(c => [c, soma[c], somaDesp(soma[c])]).sort((a, b) => b[2] - a[2]);
        if (itens.length > 8) itens = itens.slice(0, 7).concat([['Outras', itens.slice(7).flatMap(x => x[1]), itens.slice(7).reduce((t, x) => t + x[2], 0)]]);

        const eixoCruzadoTitulo = visaoDashboardAtual === 'cartao' ? 'Por Pessoa nesta categoria' : 'Por Cartão / Acordo nesta categoria';
        const eixoCruzadoKey = d => visaoDashboardAtual === 'cartao' ? ('👤 ' + (d.pessoa || 'Sem pessoa')) : (d.cartao ? '💳 ' + d.cartao : '💲 Acordo');

        box.style.display = 'block';
        box.innerHTML = `<div class="gc-card">
            <div class="gc-topo"><span class="gc-titulo">Categorias · toque para detalhar ${resetBtn}</span><div style="display:flex; align-items:center; gap:6px;"><span class="gc-total">${brl(total)}</span>${modeSwitch}</div></div>
            ${filtrosHtml}
            ${itens.length ? itens.map(([c, ds, v]) => {
                const subs = {}; ds.forEach(d => { const k = (d.subcategoria || '').trim(); if (k) (subs[k] = subs[k] || []).push(d); });
                const chaves = Object.keys(subs), semSub = ds.filter(d => !(d.subcategoria || '').trim());
                const subsHtml = chaves.length > 0
                    ? `<div class="gc-drill-sec">Subcategorias</div>` + chaves.map(k => [k, somaDesp(subs[k])]).sort((a, b) => b[1] - a[1]).concat(semSub.length ? [['Sem subcategoria', somaDesp(semSub)]] : []).map(([k, sv]) => linha('↳ ' + k, sv, v, c + ' › ' + k)).join('')
                    : '';
                const cruzado = {}; ds.forEach(d => { const k = eixoCruzadoKey(d); cruzado[k] = (cruzado[k] || 0) + getValorAjustadoEmprestimo(d); });
                const cruzadoHtml = `<div class="gc-drill-sec">${eixoCruzadoTitulo}</div>` + Object.entries(cruzado).sort((a, b) => b[1] - a[1]).map(([k, cv]) => linha(k, cv, v, c + ' · ' + k)).join('');
                const aberta = graficoCatAberta === c;
                return `<div class="gc-grupo tem-sub${aberta ? ' aberto' : ''}"><div data-cat="${escHtml(c)}" onclick="alternarDrillCategoria(this, this.dataset.cat)">${linha(c, v, total, c)}</div><div class="gc-drill">${subsHtml}${cruzadoHtml}</div></div>`;
            }).join('') : '<div class="gc-linha"><span class="gc-nome" style="flex:1">Nada neste filtro.</span></div>'}
        </div>`;
    }
    
    
    // Re-desenha a tela que está aberta (dashboard, calendário, extrato ou config) depois de qualquer alteração
    function atualizarTelaAtual() {
        if (typeof currentUser === 'undefined' || !currentUser) return;
        const aberta = id => { const el = document.getElementById('tela-' + id); return !!el && el.style.display === 'block'; };
        if (aberta('dashboard')) atualizarSaldos();
        if (aberta('calendario')) { fecharDetalheDia(); renderizarCalendario(); }
        if (aberta('extrato')) renderizarExtrato();
        if (aberta('config')) { renderizarListaParcelamentos(); renderizarListaTransferencia(); if (typeof gc209RenderAnalise === 'function') gc209RenderAnalise(); }
    }

    function alternarVisaoDash(modo) {
        visaoDashboardAtual = (modo === 'cartao' || modo === 'fatura') ? 'cartao' : 'pessoa';
        const bP = document.getElementById('btn-visao-pessoa');
        const bC = document.getElementById('btn-visao-cartao');
        if (bP) bP.classList.toggle('active', visaoDashboardAtual === 'pessoa');
        if (bC) bC.classList.toggle('active', visaoDashboardAtual === 'cartao');
        atualizarSaldos();
    }

    /* ===== Ordenação das listas: quem ainda deve vem primeiro (maior dívida no topo); quem já pagou (verde) desce ===== */
    // Ordem cronológica pela MESMA data que aparece na linha (como num extrato de cartão)
    const dataExibida = x => String(x.dataCompra || x.data || ((x.dataRef || '0000-00') + '-01'));
    const porDataVirtual = (a, b) => dataExibida(a).localeCompare(dataExibida(b)) || String(a.desc || '').localeCompare(String(b.desc || ''));
    function resumoPessoa(p, despesas, pags) {
        const dp = despesas.filter(d => d.pessoa === p), pp = pags.filter(pg => pg.pessoa === p);
        const sumD = dp.reduce((s, d) => s + getValorAjustadoEmprestimo(d), 0), sumP = pp.reduce((s, pg) => s + pg.valor, 0);
        return { p, dp, pp, sumD, sumP, saldo: sumD - sumP };
    }
    function ordenarPorDivida(resumos) {
        return resumos.sort((a, b) => {
            const qa = a.saldo <= 0.01, qb = b.saldo <= 0.01;
            if (qa !== qb) return qa ? 1 : -1;
            return qa ? a.p.localeCompare(b.p) : ((b.saldo - a.saldo) || a.p.localeCompare(b.p));
        });
    }
    // Situação calculada em tempo real a partir dos totais já filtrados; não grava campos no banco.
    function gcStatusPagamento(saldo, recebido) {
        if (saldo <= 0.01) return { classe: 'pago', rotulo: 'Pagamento completo' };
        if (recebido > 0.01) return { classe: 'parcial', rotulo: 'Pagamento parcial' };
        return { classe: 'sem-pagamento', rotulo: 'Sem pagamento' };
    }
    // Quem ainda deve mostra o saldo; quem já pagou mostra o valor lançado (e crédito, se houver).
    function textoSaldo(saldo, lancado) { return saldo > 0.01 ? brl(saldo) : brl(lancado || 0) + (saldo < -0.01 ? ' (crédito ' + brl(-saldo) + ')' : ''); }
    function gcSimboloStatus(classe) {
        const simbolo = classe === 'pago' ? '✓' : (classe === 'parcial' ? '⚠️' : '❌');
        return `<span class="gc-status-symbol ${classe}" role="img" aria-label="${classe}" title="${classe}">${simbolo}</span>`;
    }
    const somaDesp = lista => lista.reduce((s, d) => s + getValorAjustadoEmprestimo(d), 0);
    function linhaDespesaArvore(d) {
        const i = formatarInfoItem(d, false), v = getValorAjustadoEmprestimo(d);
        return `<div class="t-row" onclick="abrirEdicao(${d.id}, 'desp')"><div class="t-desc"><strong>${i.descLimp} ${i.badgeP} ${i.compIcon}</strong><span>📅 ${i.textData} | Ref: ${formatarMesAno(d.dataRef)} ${i.cat}</span></div><div class="t-val desp">${brl(v)}</div></div>`;
    }

    function construirArvorePessoas(pessoasUnicas, despesas, pags) {
        let html = '';
        const resumos = ordenarPorDivida(pessoasUnicas.map(p => resumoPessoa(p, despesas, pags)).filter(r => Math.abs(r.saldo) > 0.01 || r.sumD > 0 || r.sumP > 0));
        resumos.forEach(({ p, dp, pp, sumD, sumP, saldo }) => {
            const quitado = saldo <= 0.01; const idP = 'p_' + Math.random().toString(36).substr(2, 9); let subHtml = '';
            // origens (cartões e acordos), da maior para a menor; lançamentos de cada uma em ordem de data
            const grupos = [...new Set(dp.map(d => d.cartao || '💲 ACORDOS / DINHEIRO'))].filter(Boolean).map(c => {
                const dc = dp.filter(d => (d.cartao || '💲 ACORDOS / DINHEIRO') === c).sort(porDataVirtual); return { c, dc, sumC: somaDesp(dc) };
            }).sort((x, y) => (y.sumC - x.sumC) || x.c.localeCompare(y.c));
            grupos.forEach(({ c, dc, sumC }) => {
                const idC = idP + '_' + Math.random().toString(36).substr(2, 9);
                subHtml += `<div class="sub-tree-card" id="${idC}"><div class="sub-tree-header" onclick="document.getElementById('${idC}').classList.toggle('open')"><span>${c.includes('💲') ? c : '💳 ' + c}</span><span style="color: var(--text);">${brl(sumC)}</span></div><div class="sub-tree-body">${dc.map(linhaDespesaArvore).join('')}</div></div>`;
            });
            if (sumP > 0) {
                const pagHtml = pp.slice().sort(porDataVirtual).map(pg => {
                    const i = formatarInfoItem(pg, true);
                    return `<div class="t-row" onclick="abrirEdicao(${pg.id}, 'pag')"><div class="t-desc"><strong>${i.descLimp} ${i.badgeP} ${i.compIcon}</strong><span>📅 Recebido: ${i.textData}</span></div><div class="t-val pag">- ${brl(pg.valor)}</div></div>`;
                }).join('');
                subHtml += `<div class="sub-tree-card" id="${idP}_pags" style="border-color: var(--success);"><div class="sub-tree-header" style="color: var(--success);" onclick="document.getElementById('${idP}_pags').classList.toggle('open')"><span>💰 Pagamentos / Abatimentos</span><span>- ${brl(sumP)}</span></div><div class="sub-tree-body">${pagHtml}</div></div>`;
            }
            const statusPessoaInfo = gcStatusPagamento(saldo, sumP);
            const statusPessoa = statusPessoaInfo.classe, rotuloStatusPessoa = statusPessoaInfo.rotulo;
            html += `<div class="tree-card${quitado ? ' quitado' : ''}" id="${idP}"><div class="tree-header" onclick="document.getElementById('${idP}').classList.toggle('open')"><div class="tree-person-info">👤&nbsp;<span>${p}</span></div><span class="gc-status-value" style="color: ${quitado ? 'var(--success)' : (statusPessoa === 'parcial' ? '#f5b324' : 'var(--danger)')}">${textoSaldo(saldo, sumD)}${gcSimboloStatus(statusPessoa)}</span></div><div class="tree-body">${subHtml}</div></div>`;
        });
        return html;
    }

    function construirArvoreCartoes(despesas) {
        // Visão Unificada POR CARTÃO + FATURAS (v1.2):
        // Conciliação exata no período selecionado + ciclos de fechamento/melhor dia/vencimento,
        // alertas operacionais (próximos 30 dias e vencidas em aberto), status PAGA/EM ABERTO e acordos em aberto.
        const hoje0 = new Date(), hoje = new Date(hoje0.getFullYear(), hoje0.getMonth(), hoje0.getDate());
        const rnd = () => Math.random().toString(36).substr(2, 8);
        const gruposCartao = [...new Set(despesas.map(d => d.cartao).filter(Boolean))].map(nome => {
            const itensCartao = despesas.filter(d => d.cartao === nome);
            const porRef = [...new Set(itensCartao.map(d => d.dataRef).filter(Boolean))].sort();
            const c = dadosCartao(nome);
            const faturas = porRef.map(ref => {
                const itens = itensCartao.filter(d => d.dataRef === ref).sort(porDataVirtual);
                const total = somaDesp(itens);
                const configurado = !!(c && diaValido(c.fechamento) && diaValido(c.vencimento));
                const dt = configurado ? datasFatura(c, ref) : null;
                const paga = !!(c && (c.pagas || []).includes(ref));
                const vencida = !!(dt && dt.venc < hoje && !paga);
                return { ref, itens, total, paga, vencida, fecha: dt && dt.fecha, venc: dt && dt.venc, configurado };
            });
            const total = somaDesp(itensCartao);
            const todasPagas = faturas.length > 0 && faturas.every(f => f.paga);
            const temVencida = faturas.some(f => f.vencida);
            return { nome, c, faturas, total, todasPagas, temVencida };
        }).filter(x => x.total > 0 || x.faturas.length > 0).sort((a, b) => (b.total - a.total) || a.nome.localeCompare(b.nome));

        const totalGeral = gruposCartao.reduce((s, c) => s + c.total, 0);
        let em30 = 0, vencido = 0;
        const despesasAlertas = obterDespesasPermitidas();
        const cartoesAlertas = (db.cartoes || []).filter(c => typeof c === 'object' && !(db.cartoesInativos || []).includes(c.nome) && diaValido(c.fechamento) && diaValido(c.vencimento));
        cartoesAlertas.forEach(c => faturasDoCartao(c, hoje, despesasAlertas).forEach(f => {
            if (f.vencida) vencido += f.total;
            else if (diasEntre(f.venc, hoje) <= 30) em30 += f.total;
        }));

        let html = `<div class="fat-resumo-box">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <span style="font-size:0.68rem; color:var(--text-light); font-weight:800; text-transform:uppercase;">Total dos cartões no período</span>
                <strong style="font-size:0.98rem; color:var(--text); font-variant-numeric:tabular-nums;">${brl(totalGeral)}</strong>
            </div>
            <div class="fat-alerta-grid">
                <div class="fat-alerta-pill">
                    <span>Vencem em 30 dias</span>
                    <strong>${brl(em30)}</strong>
                </div>
                <div class="fat-alerta-pill${vencido > 0.005 ? ' perigo' : ''}">
                    <span>${vencido > 0.005 ? '⚠ Vencidas em aberto' : 'Faturas vencidas'}</span>
                    <strong style="${vencido <= 0.005 ? 'color:var(--success);' : ''}">${vencido > 0.005 ? brl(vencido) : '✔ Em dia'}</strong>
                </div>
            </div>
        </div>`;

        if (!gruposCartao.length) {
            html += '<p class="helper" style="text-align:center;">Sem lançamentos de cartão no período selecionado.</p>';
        }

        gruposCartao.forEach(({ nome, c, faturas, total, todasPagas, temVencida }) => {
            const id = 'card_' + rnd();
            const cfgDias = c && diaValido(c.fechamento) && diaValido(c.vencimento)
                ? `Fecha dia ${diaValido(c.fechamento)} · Melhor dia ${cartaoMelhorDia(c)} · Vence dia ${diaValido(c.vencimento)}`
                : 'Configure fechamento e vencimento em Ajuste';
            const badgeVenc = temVencida ? '<span class="fat-badge-vencida">⚠ VENCIDA</span>' : '';
            const pagasCartao = faturas.filter(f => f.paga).length;
            const statusCartao = todasPagas ? 'pago' : (pagasCartao > 0 ? 'parcial' : 'sem-pagamento');
            const corTotal = todasPagas ? 'var(--success)' : (statusCartao === 'parcial' ? '#f5b324' : 'var(--danger)');
            const rotuloStatusCartao = todasPagas ? 'Faturas pagas' : (statusCartao === 'parcial' ? 'Pagamento parcial: há faturas pagas e em aberto' : 'Sem pagamento: faturas em aberto');
            const simboloStatusCartao = statusCartao === 'pago' ? '✓' : (statusCartao === 'parcial' ? '⚠️' : '❌');

            const corpo = faturas.map(f => {
                const porPessoa = [...new Set(f.itens.map(d => d.pessoa))].filter(Boolean).map(p => {
                    const its = f.itens.filter(d => d.pessoa === p).sort(porDataVirtual);
                    return { p, its, soma: somaDesp(its) };
                }).sort((a, b) => (b.soma - a.soma) || a.p.localeCompare(b.p));

                const sub = porPessoa.map(x => {
                    const sid = id + '_' + rnd();
                    return `<div class="sub-tree-card" id="${sid}"><div class="sub-tree-header" onclick="document.getElementById('${sid}').classList.toggle('open')"><div class="tree-person-info"><div class="avatar">${getIniciais(x.p)}</div><span>${escHtml(x.p)}</span></div><span style="color:var(--text);">${brl(x.soma)}</span></div><div class="sub-tree-body">${x.its.map(linhaDespesaArvore).join('')}</div></div>`;
                }).join('');

                const detalheData = f.configurado
                    ? linhaFatura({ fecha: f.fecha, venc: f.venc, fechada: f.fecha < hoje, vencida: f.vencida }, hoje)
                    : 'Fechamento e vencimento não configurados neste cartão';
                const status = f.paga
                    ? '<span style="color:var(--success);">· PAGA</span>'
                    : (f.vencida ? '<span style="color:var(--danger);">· VENCIDA</span>' : '<span style="color:#f5b324;">· EM ABERTO</span>');
                const acao = f.paga
                    ? `<button type="button" class="fat-btn-status" data-n="${escHtml(nome)}" data-r="${f.ref}" onclick="desfazerFaturaPaga(this.dataset.n, this.dataset.r)">↩ desfazer</button>`
                    : `<button type="button" class="fat-btn-status marcar" data-n="${escHtml(nome)}" data-r="${f.ref}" onclick="marcarFaturaPaga(this.dataset.n, this.dataset.r)">✔ marcar paga</button>`;

                return `<div class="fat-fatura-bloco">
                    <div style="padding:3px 2px 2px; font-size:0.74rem; display:flex; justify-content:space-between; align-items:center; gap:6px; font-weight:800;">
                        <span>Fatura ${formatarMesAno(f.ref)} ${status}</span>
                        <span style="white-space:nowrap; display:inline-flex; align-items:center; gap:6px;">${brl(f.total)} ${acao}</span>
                    </div>
                    <div class="fat-sub" style="padding:0 2px 4px;">${detalheData}</div>
                    ${sub}
                </div>`;
            }).join('');

            html += `<div class="tree-card${todasPagas ? ' quitado' : ''}" id="${id}">
                <div class="tree-header" onclick="document.getElementById('${id}').classList.toggle('open')">
                    <div class="tree-person-info">
                        <div class="avatar">💳</div>
                        <div style="min-width:0;">
                            <span>${escHtml(nome)}${badgeVenc}</span>
                            <div class="fat-sub">${cfgDias}</div>
                        </div>
                    </div>
                    <span class="gc-status-value" style="color:${corTotal}; white-space:nowrap;">${brl(total)}<span class="gc-status-symbol ${statusCartao}" role="img" aria-label="${rotuloStatusCartao}" title="${rotuloStatusCartao}">${simboloStatusCartao}</span></span>
                </div>
                <div class="tree-body">${corpo}</div>
            </div>`;
        });

        // Acordos em aberto como alertas separados dos cartões
        const ac = acordosEmAlerta(hoje);
        if (ac.length) {
            const porPessoa = [...new Set(ac.map(x => x.d.pessoa))].filter(Boolean).map(p => {
                const its = ac.filter(x => x.d.pessoa === p);
                return { p, its, soma: its.reduce((s, x) => s + getValorAjustadoEmprestimo(x.d), 0) };
            }).sort((a, b) => b.soma - a.soma);
            const idAc = 'ac_' + rnd();
            const corpoAc = porPessoa.map(x => {
                const sid = idAc + '_' + rnd();
                const rows = x.its.map(({d, venc, dias}) => {
                    const venceu = dias < 0, rolou = d.dataRefOrig && d.dataRefOrig !== d.dataRef;
                    return `<div class="t-row" onclick="abrirEdicao(${d.id}, 'desp')"><div class="t-desc"><strong>${escHtml(String(d.desc || '').replace(/\s*\(\d+\/\d+\)\s*$/, ''))}${rolou ? ' <span style="display:inline-block; margin-left:6px; padding:1px 6px; border-radius:6px; font-size:0.6rem; background:#ef4444; color:#fff;">↻ ' + formatarMesAno(d.dataRefOrig) + '</span>' : ''}</strong><span style="color:${venceu ? 'var(--danger)' : 'var(--text-light)'};">${venceu ? 'venceu' : 'vence'} ${fmtDM(venc)} (${textoDias(dias)})${d.jurosRegra ? ' · com juros' : ''}</span></div><div class="t-val ${venceu ? 'desp' : ''}">${brl(getValorAjustadoEmprestimo(d))}</div></div>`;
                }).join('');
                return `<div class="sub-tree-card" id="${sid}"><div class="sub-tree-header" onclick="document.getElementById('${sid}').classList.toggle('open')"><div class="tree-person-info"><div class="avatar">${getIniciais(x.p)}</div><span>${escHtml(x.p)}</span></div><span style="color:var(--text);">${brl(x.soma)}</span></div><div class="sub-tree-body">${rows}</div></div>`;
            }).join('');
            const totalAc = ac.reduce((s, x) => s + getValorAjustadoEmprestimo(x.d), 0);
            html += `<div style="margin:12px 4px 5px; font-size:0.7rem; color:var(--text-light); font-weight:800; text-transform:uppercase;">Acordos em aberto · alertas separados</div><div class="tree-card" id="${idAc}"><div class="tree-header" onclick="document.getElementById('${idAc}').classList.toggle('open')"><div class="tree-person-info"><div class="avatar">💲</div><span>Acordos</span></div><span style="color:var(--danger);">${brl(totalAc)}</span></div><div class="tree-body">${corpoAc}</div></div>`;
        }
        return html;
    }

    /* ================= CALENDÁRIO COM LISTA CORRIGIDA ================= */
    function mudarMesCalendario(d) { dataCalendario.setMonth(dataCalendario.getMonth() + d); document.getElementById('cal-seletor-mes').value = `${dataCalendario.getFullYear()}-${String(dataCalendario.getMonth()+1).padStart(2,'0')}`; renderizarCalendario(); }
    function irParaHoje() { dataCalendario = new Date(); dataCalendario.setDate(1); document.getElementById('cal-seletor-mes').value = `${dataCalendario.getFullYear()}-${String(dataCalendario.getMonth()+1).padStart(2,'0')}`; renderizarCalendario(); }
    function irParaMesCalendario() { let v = document.getElementById('cal-seletor-mes').value; if(v) { let p = v.split('-'); dataCalendario = new Date(p[0], p[1]-1, 1); renderizarCalendario(); } }

    // Calendário: usa EXATAMENTE a mesma data virtual da Visão/Por Pessoa/Por Cartão.
    // Assim, competência e dia do lançamento são idênticos em todas essas telas.
    // Recebimentos continuam posicionados pela data efetiva em que foram registrados.
    function dataRealCalendario(valor) {
        if (valor instanceof Date && !isNaN(valor.getTime())) return { ano: valor.getFullYear(), mes: valor.getMonth()+1, dia: valor.getDate() };
        const v = String(valor || '').trim(); let m;
        // ISO (inclusive timestamp) e formato brasileiro com ou sem horário.
        if ((m = v.match(/^(\d{4})-(\d{2})-(\d{2})(?:$|[T\s])/))) {
            const ano=Number(m[1]), mes=Number(m[2]), dia=Number(m[3]);
            const dt=new Date(ano,mes-1,dia);
            return dt.getFullYear()===ano && dt.getMonth()+1===mes && dt.getDate()===dia ? {ano,mes,dia} : null;
        }
        if ((m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:$|\s)/))) {
            const dia=Number(m[1]), mes=Number(m[2]), ano=Number(m[3]);
            const dt=new Date(ano,mes-1,dia);
            return dt.getFullYear()===ano && dt.getMonth()+1===mes && dt.getDate()===dia ? {ano,mes,dia} : null;
        }
        return null;
    }
    function mesDataRealCalendario(valor) {
        const d = dataRealCalendario(valor);
        return d && d.mes >= 1 && d.mes <= 12 && d.dia >= 1 && d.dia <= 31 ? `${d.ano}-${String(d.mes).padStart(2,'0')}` : '';
    }
    function isoDataCalendario(dt) {
        return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
    }
    function textoDataCalendario(valor) {
        const d = dataRealCalendario(valor);
        return d ? `${String(d.dia).padStart(2,'0')}/${String(d.mes).padStart(2,'0')}` : '';
    }
    function dataEventoDespesaCalendario(d) {
        // Fonte única: a mesma regra usada por atualizarSaldos()/Visão.
        // Cartão: dataRef + dia de vencimento cadastrado.
        // Dinheiro/outros: dataRef + dia 01.
        // Fallbacks preservam registros antigos sem dataRef válida.
        try {
            const virtual = calcularDataVirtual(d);
            const validada = dataRealCalendario(virtual);
            if (validada) return isoDataCalendario(new Date(validada.ano, validada.mes - 1, validada.dia));
        } catch (e) {}
        const ref = String(d && d.dataRef || '').trim();
        if (/^\d{4}-\d{2}$/.test(ref)) {
            try { return isoDataCalendario(dataNoMes(ref, 1)); } catch (e) {}
        }
        const compra = dataRealCalendario(d && (d.dataCompra || d.data));
        return compra ? `${compra.ano}-${String(compra.mes).padStart(2,'0')}-${String(compra.dia).padStart(2,'0')}` : '';
    }

    function rotuloEventoCalendario(d, dataEvento) {
        if (/\(\s*\d+\s*\/\s*\d+\s*\)/.test(String(d.desc || ''))) return `Parcela · ${textoDataCalendario(dataEvento)}`;
        if (d.isEmprestimo || d.isAssinatura) return `Compromisso · ref. ${formatarMesAno(d.dataRef || '')}`;
        return 'Compra realizada';
    }

    function renderizarCalendario() {
        const grid = document.getElementById('cal-grid-dias'); grid.innerHTML = '';
        let ano = dataCalendario.getFullYear(); let mes = dataCalendario.getMonth(); let mesStr = `${ano}-${String(mes+1).padStart(2, '0')}`;
        document.getElementById('cal-mes-display').innerText = formatarMesAno(mesStr);
        
        const fP = document.getElementById('cal-filtro-pessoa').value;
        let desp = obterDespesasPermitidas().filter(d => d.dataRef === mesStr && (fP === 'TODOS' || d.pessoa === fP) && (cartoesSelCal.length === 0 || cartoesSelCal.includes(d.cartao)));
        let pag = obterPagamentosPermitidos().filter(p => (p.dataRef || p.data.substring(0,7)) === mesStr && (fP === 'TODOS' || p.pessoa === fP));

        let mapa = {}; let totD = 0; let totP = 0; let maxDias = new Date(ano, mes+1, 0).getDate(); const itens = [];
        
        desp.forEach(d => {
            let dia = d.dataCompra && d.dataCompra.includes('-') ? parseInt(d.dataCompra.split('-')[2]) : 10;
            if(!d.dataCompra && d.cartao) { let ci = db.cartoes.find(c => (c.nome||c) === d.cartao); dia = ci && ci.vencimento ? ci.vencimento : 10; }
            if(dia > maxDias) dia = maxDias; if(dia < 1) dia = 1;
            let v = getValorAjustadoEmprestimo(d);
            if(!mapa[dia]) mapa[dia] = {d:0, p:0}; mapa[dia].d += v; totD += v; itens.push({ dia, d, v });
        });

        pag.forEach(p => {
            let dia = p.data && p.data.includes('-') ? parseInt(p.data.split('-')[2]) : 1;
            if(dia > maxDias) dia = maxDias; if(dia < 1) dia = 1;
            if(!mapa[dia]) mapa[dia] = {d:0, p:0}; mapa[dia].p += p.valor; totP += p.valor; itens.push({ dia, p });
        });

        document.getElementById('cal-metric-cobrado').innerText = brl(totD); document.getElementById('cal-metric-recebido').innerText = brl(totP);
        document.getElementById('cal-metric-saldo').innerText = brl(Math.abs(totD - totP));

        // Lista do mês, agrupada por dia (aparece sempre; tocar no dia do calendário abre só aquele dia)
        itens.sort((a, b) => a.dia - b.dia || (a.d || a.p).pessoa.localeCompare((b.d || b.p).pessoa) || String((a.d || a.p).desc || '').localeCompare(String((b.d || b.p).desc || ''))); let htmlL = ''; let diaAtualL = null;
        itens.forEach(it => {
            if (it.dia !== diaAtualL) { diaAtualL = it.dia; htmlL += `<div class="cal-lista-dia">Dia ${it.dia}</div>`; }
            if (it.d) { const i = formatarInfoItem(it.d, false); htmlL += `<div class="t-row" onclick="abrirEdicao(${it.d.id}, 'desp')"><div class="t-desc"><strong>${i.descLimp} ${i.badgeP}</strong><span>👤 ${it.d.pessoa} | 💳 ${it.d.cartao||'💲'}</span></div><div class="t-val desp">${brl(it.v)}</div></div>`; }
            else { const i = formatarInfoItem(it.p, true); htmlL += `<div class="t-row" onclick="abrirEdicao(${it.p.id}, 'pag')"><div class="t-desc"><strong>${i.descLimp} ${i.badgeP}</strong><span>👤 ${it.p.pessoa} | 💰 Recebido</span></div><div class="t-val pag">+ ${brl(it.p.valor)}</div></div>`; }
        });
        document.getElementById('cal-mes-titulo').innerText = `LANÇAMENTOS DE ${formatarMesAno(mesStr)} (${itens.length})`;
        document.getElementById('cal-mes-lista').innerHTML = htmlL || '<p style="color:var(--text-light); text-align:center; font-size:0.8rem;">Sem lançamentos neste mês.</p>';

        let primDia = new Date(ano, mes, 1).getDay();
        const agora = new Date(); const ehMesAtual = agora.getFullYear() === ano && agora.getMonth() === mes;
        const estHoje = n => (ehMesAtual && n === agora.getDate()) ? 'style="outline:2px solid var(--primary); outline-offset:-2px;"' : '';
        for(let i=0; i<primDia; i++) grid.innerHTML += `<div class="cal-day empty"></div>`;
        
        for(let dia=1; dia<=maxDias; dia++) {
            if(mapa[dia]) {
                let tD = mapa[dia].d > 0 ? `${mapa[dia].d.toFixed(0)}` : '';
                let tP = mapa[dia].p > 0 ? `<span style="color:var(--success)">+${mapa[dia].p.toFixed(0)}</span>` : '';
                grid.innerHTML += `<div class="cal-day has-data" ${estHoje(dia)} onclick="abrirDetalheCalendario(${dia}, this)"><div class="c-date">${dia}</div><div class="c-val">${tD}${tD&&tP?'<br>':''}${tP}</div></div>`;
            } else { grid.innerHTML += `<div class="cal-day" ${estHoje(dia)}><div class="c-date" style="opacity:0.3;">${dia}</div></div>`; }
        }
    }

    function abrirDetalheCalendario(dia, el) {
        document.querySelectorAll('.cal-day').forEach(el => el.classList.remove('selected'));
        if (el) el.classList.add('selected');
        
        let mesStr = document.getElementById('cal-seletor-mes').value;
        const fP = document.getElementById('cal-filtro-pessoa').value;
        
        const [anoDet, mesDet] = mesStr.split('-').map(Number); const maxDiaDet = new Date(anoDet, mesDet, 0).getDate();
        let despDia = obterDespesasPermitidas().filter(d => {
            if(d.dataRef !== mesStr || (fP !== 'TODOS' && d.pessoa !== fP) || (cartoesSelCal.length > 0 && !cartoesSelCal.includes(d.cartao))) return false;
            let dDia = d.dataCompra && d.dataCompra.includes('-') ? parseInt(d.dataCompra.split('-')[2]) : 10;
            if(!d.dataCompra && d.cartao) { let ci = db.cartoes.find(c => (c.nome||c) === d.cartao); dDia = ci && ci.vencimento ? ci.vencimento : 10; }
            return Math.min(dDia, maxDiaDet) === dia;
        }).sort((x, y) => x.pessoa.localeCompare(y.pessoa) || String(x.desc || '').localeCompare(String(y.desc || '')));

        let pagDia = obterPagamentosPermitidos().filter(p => {
            if((p.dataRef || p.data.substring(0,7)) !== mesStr || (fP !== 'TODOS' && p.pessoa !== fP)) return false;
            let pDia = p.data && p.data.includes('-') ? parseInt(p.data.split('-')[2]) : 1;
            return Math.min(pDia, maxDiaDet) === dia;
        }).sort((x, y) => x.pessoa.localeCompare(y.pessoa) || String(x.desc || '').localeCompare(String(y.desc || '')));
        
        let html = '';
        despDia.forEach(d => {
            let i = formatarInfoItem(d, false); let v = getValorAjustadoEmprestimo(d);
            html += `<div class="t-row" onclick="abrirEdicao(${d.id}, 'desp')"><div class="t-desc"><strong>${i.descLimp} ${i.badgeP}</strong><span>👤 ${d.pessoa} | 💳 ${d.cartao||'💲'}</span></div><div class="t-val desp">${brl(v)}</div></div>`;
        });
        pagDia.forEach(pg => {
            let i = formatarInfoItem(pg, true);
            html += `<div class="t-row" onclick="abrirEdicao(${pg.id}, 'pag')"><div class="t-desc"><strong>${i.descLimp} ${i.badgeP}</strong><span>👤 ${pg.pessoa} | 💰 Recebido</span></div><div class="t-val pag">+ ${brl(pg.valor)}</div></div>`;
        });
        
        document.getElementById('cal-dia-titulo').innerText = `DIA ${dia}`;
        document.getElementById('cal-dia-lista').innerHTML = html || '<p style="color:var(--text-light); text-align:center;">Sem movimentos detalhados.</p>';
        document.getElementById('cal-dia-detalhe').classList.add('open');
    }
    function fecharDetalheDia() { document.querySelectorAll('.cal-day').forEach(el => el.classList.remove('selected')); document.getElementById('cal-dia-detalhe').classList.remove('open'); }

    /* ================= EXTRATO & COBRANÇA ================= */
    let extSelecionados = new Set();
    function mudouFiltroExtrato() { document.getElementById('extrato-custom-dates').style.display = document.getElementById('extrato-filtro-global').value === 'PERSONALIZADO' ? 'grid' : 'none'; renderizarExtrato(); }
    
    function casaBusca(x, busca) {
        if (!busca) return true;
        const v = Number(x.valor) || 0, va = Number(getValorAjustadoEmprestimo(x)) || 0; // acha tanto o principal quanto o valor com juros
        const txt = [x.desc, x.pessoa, x.cartao, x.categoria, x.subcategoria, v.toFixed(2), v.toFixed(2).replace('.', ','), va.toFixed(2), va.toFixed(2).replace('.', ',')].join(' ').toLowerCase();
        return busca.split(/\s+/).every(t => txt.includes(t));
    }

    function renderizarExtrato() {
        extSelecionados.clear(); atualizarContadorExt();
        const fP = document.getElementById('extrato-pessoa').value;
        let range = getFiltroRange('extrato-filtro-global', 'extrato-dt-ini', 'extrato-dt-fim');
        const busca = ((document.getElementById('extrato-busca')||{}).value || '').trim().toLowerCase();

        let filtradas = [];
        obterDespesasPermitidas().forEach(d => {
            if (extratoModo === 'receb') return;
            if (!casaBusca(d, busca)) return;
            if (fP !== "TODOS" && d.pessoa !== fP) return;
            if (cartoesSelExt.length > 0 && d.cartao && !cartoesSelExt.includes(d.cartao)) return;
            if (dentroDoPeriodo(d, range)) filtradas.push({...d, _uid: 'desp_'+d.id, _tipo: 'desp'});
        });
        obterPagamentosPermitidos().forEach(pg => {
            if (extratoModo === 'compras') return;
            if (!casaBusca(pg, busca)) return;
            if (fP !== "TODOS" && pg.pessoa !== fP) return;
            if (cartoesSelExt.length > 0 && extratoModo !== 'receb') return;
            if (dentroDoPeriodo(pg, range)) filtradas.push({...pg, _uid: 'pag_'+pg.id, _tipo: 'pag'});
        });
        filtradas.sort(porDataVirtual);
        if (extratoModo === 'receb') return renderizarRecebidos(filtradas);

        // Uma seção por pessoa, com o saldo dela: quem ainda deve vem primeiro (maior dívida no topo); quem já pagou (verde) desce
        const porPessoa = {}; filtradas.forEach(x => (porPessoa[x.pessoa] = porPessoa[x.pessoa] || []).push(x));
        const grupos = ordenarPorDivida(Object.keys(porPessoa).map(p => ({ p, itens: porPessoa[p], saldo: porPessoa[p].reduce((t, x) => t + (x._tipo === 'desp' ? getValorAjustadoEmprestimo(x) : -x.valor), 0), lancado: porPessoa[p].filter(x => x._tipo === 'desp').reduce((t, x) => t + getValorAjustadoEmprestimo(x), 0) })));
        const linha = d => {
            let isD = d._tipo === 'desp'; let i = formatarInfoItem(d, !isD);
            let val = isD ? getValorAjustadoEmprestimo(d) : d.valor;
            let selClass = extSelecionados.has(d._uid) ? 'selected' : '';
            let chkStyle = extSelecionados.has(d._uid) ? 'background: var(--primary); border-color: var(--primary); color: var(--bg);' : 'color: transparent; border-color: var(--text-light); background: transparent;';
            return `<div class="check-item ${selClass}" id="ext-item-${d._uid}" data-pessoa="${escHtml(d.pessoa)}" onclick="toggleExtratoSel('${d._uid}')">
                <span class="material-icons-outlined check-mark" style="${chkStyle} border-width:2px; border-style:solid; border-radius: 5px; display:flex; align-items:center; justify-content:center; width:18px; height:18px; flex:none; transition:0.2s;">check</span>
                <div class="t-desc"><strong>${i.descLimp} ${i.badgeP} ${i.compIcon}</strong><span>${isD ? `💳 ${d.cartao||'💲'}` : '💰 Recebido'} • ${i.textData} • Ref: ${formatarMesAno(d.dataRef || d.data.substring(0,7))}</span></div>
                <div class="t-val" style="color:${isD ? 'var(--danger)' : 'var(--success)'};">${isD ? '' : '+ '}${brl(val)}</div>
            </div>`;
        };
        let html = grupos.map(g => {
            const quitado = g.saldo <= 0.01;
            const recebidoPessoa = g.itens.filter(x => x._tipo === 'pag').reduce((t, x) => t + (Number(x.valor) || 0), 0);
            const statusPessoa = gcStatusPagamento(g.saldo, recebidoPessoa);
            return `<div class="ext-grupo${quitado ? ' quitado' : ''}"><div class="avatar">${getIniciais(g.p)}</div><span class="ext-grupo-nome">${escHtml(g.p)}</span><span class="gc-status-value" style="color:${quitado ? 'var(--success)' : 'var(--danger)'};" title="${statusPessoa.rotulo} no período filtrado">${textoSaldo(g.saldo, g.lancado)}<span class="gc-status-dot gc-status-after-value ${statusPessoa.classe}" role="img" aria-label="${statusPessoa.rotulo}"></span></span><button class="btn-small" style="padding:3px 8px; font-size:0.65rem;" onclick="selecionarPessoaExtrato(decodeURIComponent('${encodeURIComponent(g.p)}'))" title="Selecionar todos os lançamentos desta pessoa">✔ TODOS</button></div>` + g.itens.map(linha).join('');
        }).join('');
        document.getElementById('lista-transacoes-container').innerHTML = html || '<p style="color:var(--text-light); text-align:center; padding-top:20px;">Nenhum registro no período.</p>';
    }
    // Marca (ou desmarca, se já estiverem todos marcados) os lançamentos de uma pessoa
    function selecionarPessoaExtrato(nome) {
        const divs = [...document.querySelectorAll('#lista-transacoes-container .check-item')].filter(div => div.dataset.pessoa === nome);
        const todos = divs.length > 0 && divs.every(div => div.classList.contains('selected'));
        divs.forEach(div => { const uid = div.id.replace('ext-item-', ''); if (todos === extSelecionados.has(uid)) toggleExtratoSel(uid); });
    }

    function toggleExtratoSel(uid) {
        const div = document.getElementById('ext-item-' + uid); const icon = div.querySelector('.check-mark');
        if(extSelecionados.has(uid)) { extSelecionados.delete(uid); div.classList.remove('selected'); icon.style.cssText = 'color:transparent; border-color:var(--text-light); background:transparent;'; } 
        else { extSelecionados.add(uid); div.classList.add('selected'); icon.style.cssText = 'color:var(--bg); border-color:var(--primary); background:var(--primary);'; }
        atualizarContadorExt();
    }
    function selecionarTodasExtrato() { document.querySelectorAll('#lista-transacoes-container .check-item').forEach(div => { let uid = div.id.replace('ext-item-', ''); if(!extSelecionados.has(uid)) toggleExtratoSel(uid); }); }
    
    function atualizarContadorExt() { 
        let t = 0; 
        db.despesas.forEach(d => { if(extSelecionados.has('desp_'+d.id)) t += getValorAjustadoEmprestimo(d); });
        db.pagamentos.forEach(pg => { if(extSelecionados.has('pag_'+pg.id)) t -= pg.valor; });
        document.getElementById('contagem-selecionados').innerText = `${extSelecionados.size} ITENS`; 
        document.getElementById('total-selecionados').innerText = `${brl(Math.abs(t))}`; 
        document.getElementById('total-selecionados').style.color = t < 0 ? 'var(--success)' : 'var(--text)';
    }

    function enviarZapSelecionados() {
        if(extSelecionados.size === 0) return alert("Selecione os lançamentos primeiro.");
        let sD = db.despesas.filter(d => extSelecionados.has('desp_'+d.id)).sort(porDataVirtual);
        let sP = db.pagamentos.filter(pg => extSelecionados.has('pag_'+pg.id)).sort(porDataVirtual);
        const pessoas = [...new Set(sD.map(d => d.pessoa).concat(sP.map(pg => pg.pessoa)))];
        if (pessoas.length > 1) return alert('Você marcou lançamentos de ' + pessoas.length + ' pessoas (' + pessoas.join(', ') + ').\n\nMarque os lançamentos de UMA pessoa por vez para enviar a cobrança.');
        let p = pessoas[0] || 'Cliente';
        let t = sD.reduce((a,b)=>a+getValorAjustadoEmprestimo(b),0) - sP.reduce((a,b)=>a+b.valor,0);

        let txt = `📄 *Resumo de Fatura*\n👤 *${p}*\n\n`;
        if(sD.length > 0){ txt += `🛒 *Cobranças:*\n`; sD.forEach((d,i) => txt += `${i+1}. ${d.desc} - ${brl(getValorAjustadoEmprestimo(d))}\n`); }
        if(sP.length > 0){ txt += `\n💰 *Abatimentos / Recebidos:*\n`; sP.forEach((pg,i) => txt += `${i+1}. ${pg.desc||'Recebimento'} - ${brl(pg.valor)}\n`); }
        txt += t > 0.01 ? `\n💳 *TOTAL A PAGAR: ${brl(t)}*` : (t < -0.01 ? `\n✅ *Crédito de ${brl(-t)}*` : `\n✅ *Quitado*`);
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(txt)}`, '_blank');
    }

    // Gera um recibo estreito (estilo bobina de maquininha) a partir dos lançamentos selecionados.
    async function gerarTicketSelecionados() {
        if (extSelecionados.size === 0) return alert('Selecione os lançamentos primeiro.');
        const sD = db.despesas.filter(d => extSelecionados.has('desp_'+d.id)).sort(porDataVirtual);
        const sP = db.pagamentos.filter(pg => extSelecionados.has('pag_'+pg.id)).sort(porDataVirtual);
        const pessoas = [...new Set(sD.map(d=>d.pessoa).concat(sP.map(pg=>pg.pessoa)))];
        if (pessoas.length > 1) return alert('Selecione lançamentos de apenas UMA pessoa para gerar o ticket.');
        const pessoa = pessoas[0] || 'Cliente';
        const totalDesp = sD.reduce((a,b)=>a+getValorAjustadoEmprestimo(b),0);
        const totalRec = sP.reduce((a,b)=>a+(Number(b.valor)||0),0);
        const saldo = totalDesp-totalRec;
        const largura=440, margem=28, line=30;
        const linhas=[];
        const wrap=(txt,max=32)=>{ txt=String(txt||'').replace(/\s+/g,' ').trim(); if(!txt)txt='—'; let out=[]; while(txt.length>max){let pos=txt.lastIndexOf(' ',max);if(pos<8)pos=max;out.push(txt.slice(0,pos));txt=txt.slice(pos).trim();} if(txt)out.push(txt);return out; };
        linhas.push({t:'GestCard',bold:true,center:true,size:30}); linhas.push({t:'EXTRATO / RECIBO',center:true,size:17});
        linhas.push({t:'--------------------------------',size:16}); linhas.push({t:'Pessoa: '+pessoa,bold:true});
        linhas.push({t:'Gerado: '+new Date().toLocaleDateString('pt-BR')}); linhas.push({t:'--------------------------------',size:16});
        if(sD.length){ linhas.push({t:'COBRANÇAS',bold:true}); sD.forEach((d,i)=>{wrap((i+1)+'. '+(d.desc||'Compra'),31).forEach((x,j)=>linhas.push({t:x})); const data=(d.dataCompra||d.data||'').split('-').reverse().join('/'); linhas.push({t:data+'   '+brl(getValorAjustadoEmprestimo(d)),right:true});}); }
        if(sP.length){ linhas.push({t:'--------------------------------',size:16}); linhas.push({t:'RECEBIMENTOS',bold:true}); sP.forEach((pg,i)=>{wrap((i+1)+'. '+(pg.desc||'Recebimento'),31).forEach(x=>linhas.push({t:x})); const data=(pg.data||'').split('-').reverse().join('/'); linhas.push({t:data+'   - '+brl(pg.valor),right:true});}); }
        linhas.push({t:'--------------------------------',size:16}); linhas.push({t:'Total cobrado: '+brl(totalDesp),right:true}); linhas.push({t:'Recebido: '+brl(totalRec),right:true});
        const pixTexto=(localStorage.getItem('gc210_ticket_pix_text')||'').trim();
        if(pixTexto){ linhas.push({t:'--------------------------------',size:16}); wrap(pixTexto,34).forEach(x=>linhas.push({t:x,size:17})); }
        linhas.push({t:'================================',size:16}); linhas.push({t:saldo>0.01?'SALDO: '+brl(saldo):saldo<-.01?'CRÉDITO: '+brl(-saldo):'QUITADO',bold:true,center:true,size:23}); linhas.push({t:'================================',size:16}); linhas.push({t:'GestCard • Controle financeiro',center:true,size:15});
        const altura=40+linhas.reduce((a,x)=>a+(x.size||18)+10,0)+30;
        const c=document.createElement('canvas'); c.width=largura; c.height=altura; const ctx=c.getContext('2d');
        ctx.fillStyle='#fff';ctx.fillRect(0,0,largura,altura);ctx.fillStyle='#111';ctx.textBaseline='top';
        let y=24; linhas.forEach(x=>{ctx.font=(x.bold?'bold ':'')+(x.size||18)+'px monospace'; if(x.center){ctx.textAlign='center';ctx.fillText(x.t,largura/2,y);}else if(x.right){ctx.textAlign='right';ctx.fillText(x.t,largura-margem,y);}else{ctx.textAlign='left';ctx.fillText(x.t,margem,y);} y+=(x.size||18)+10;});
        const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png')); if(!blob)return alert('Não foi possível gerar a imagem.');
        const arquivo=new File([blob],'GestCard-ticket.png',{type:'image/png'});
        if(navigator.share && navigator.canShare && navigator.canShare({files:[arquivo]})){try{await navigator.share({files:[arquivo],title:'Extrato GestCard',text:pixTexto||'Extrato em formato de ticket'});return;}catch(e){if(e.name==='AbortError')return;}}
        const url=URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download='GestCard-ticket.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);toast('Ticket gerado. Imagem salva para compartilhar.');
    }

    /* ================= MODAIS DE LANÇAMENTO (MATEMÁTICA CORRIGIDA) ================= */
    let calcTargetInput = null; let calcExp = "";
    function abrirCalc(btn) { calcTargetInput = btn.previousElementSibling; calcExp = ""; document.getElementById('calc-display').innerText = "0"; document.getElementById('modal-calc').classList.add('open'); }
    function fecharCalc() { document.getElementById('modal-calc').classList.remove('open'); calcTargetInput = null; }
    function cBtn(val) {
        // Aceita somente teclas da calculadora; nunca executa texto como JavaScript.
        if (val === 'C') calcExp = '';
        else if (/^[0-9.+*/-]$/.test(String(val)) && calcExp.length < 48) calcExp += val;
        const display = document.getElementById('calc-display');
        if (display) display.innerText = calcExp || '0';
    }
    function avaliarExpressaoCalc(expressao) {
        const tokens = String(expressao).match(/\d+(?:\.\d+)?|[()+*/-]/g) || [];
        if (!tokens.length || tokens.join('') !== String(expressao).replace(/\s+/g, '')) throw new Error('Expressão inválida');
        let i = 0;
        function fator() {
            const t = tokens[i++];
            if (t === '+' || t === '-') { const n = fator(); return t === '-' ? -n : n; }
            if (t === '(') { const n = soma(); if (tokens[i++] !== ')') throw new Error('Parênteses inválidos'); return n; }
            if (!t || !/^\d+(?:\.\d+)?$/.test(t)) throw new Error('Número inválido');
            return Number(t);
        }
        function produto() { let n = fator(); while (tokens[i] === '*' || tokens[i] === '/') { const op = tokens[i++], b = fator(); if (op === '/' && b === 0) throw new Error('Divisão por zero'); n = op === '*' ? n * b : n / b; } return n; }
        function soma() { let n = produto(); while (tokens[i] === '+' || tokens[i] === '-') { const op = tokens[i++], b = produto(); n = op === '+' ? n + b : n - b; } return n; }
        const resultado = soma();
        if (i !== tokens.length || !Number.isFinite(resultado)) throw new Error('Cálculo inválido');
        return resultado;
    }
    function cConfirmar() {
        const alvo = calcTargetInput;
        try {
            if (!alvo) return fecharCalc();
            if (calcExp) {
                const resultado = avaliarExpressaoCalc(calcExp);
                alvo.value = resultado.toFixed(2);
                alvo.dispatchEvent(new Event('input', { bubbles: true }));
            }
        } catch (e) { toast(e.message || 'Não foi possível calcular.', 'erro'); return; }
        fecharCalc();
    }

    function abrirModalLancamento() {
        { const sc = document.getElementById('subcategoria-compra'); if (sc) sc.value = ''; atualizarListaSubcat(''); }
        let hj = getLocalToday(); atualizarDicaPag();
        document.getElementById('data-compra-exata').value = hj; document.getElementById('data-compra-ref').value = hj.substring(0,7);
        document.getElementById('pag-data').value = hj; document.getElementById('pag-data-ref').value = hj.substring(0,7);
        document.getElementById('emp-data').value = hj; document.getElementById('emp-data-ref').value = hj.substring(0,7); empRefManual = false;
        
        document.getElementById('desc').value = ''; document.getElementById('pag-desc').value = ''; document.getElementById('emp-desc').value = 'Acordo / Dinheiro';
        document.getElementById('pagadores-container').innerHTML = ''; addPagador();
        
        removerImagem('preview-desp', 'file-desp', 'btn-rm-desp', 'base64Desp');
        removerImagem('preview-pag', 'file-pag', 'btn-rm-pag', 'base64Pag');
        
        document.getElementById('modal-overlay').classList.add('open'); document.getElementById('modal-lancamento').classList.add('open');
    }
    
    function fecharModais() { document.getElementById('modal-overlay').classList.remove('open'); document.querySelectorAll('.modal').forEach(m => m.classList.remove('open')); fecharCalc(); if (recargaPendente) setTimeout(recarregarSuave, 300); }
    
    function trocarAbaModal(aba) { 
        document.getElementById('form-desp').style.display = aba === 'desp' ? 'block' : 'none';
        document.getElementById('form-rec').style.display = aba === 'rec' ? 'block' : 'none';
        document.getElementById('form-emp').style.display = aba === 'emp' ? 'block' : 'none';
        document.getElementById('tab-desp').classList.toggle('active', aba === 'desp');
        document.getElementById('tab-rec').classList.toggle('active', aba === 'rec');
        document.getElementById('tab-emp').classList.toggle('active', aba === 'emp');
    }

    function atualizarMesRefCompra() { let dt = document.getElementById('data-compra-exata').value; if(dt) document.getElementById('data-compra-ref').value = dt.substring(0, 7); avaliarViradaCompra(); }
    
    function mudarTipoLancamentoGlobal(sel, classHideShow) {
        let box = sel.parentElement.parentElement.querySelector('.' + classHideShow);
        if(box) box.style.display = sel.value === 'P' ? 'block' : 'none';
        if (sel.closest('.pagador-block')) atualizarDicaPagador(sel); else if (sel.id === 'pag-tipo') atualizarDicaPag();
    }
    // Mostra "2x de R$ 100,00 = total de R$ 200,00" e troca o rótulo do valor conforme o tipo
    function dicaParcela(valorEl, tipoEl, parcEl, labelEl, dicaEl) {
        if (!valorEl || !tipoEl || !labelEl || !dicaEl) return;
        const v = parseFloat(String(valorEl.value).replace(',', '.')); const q = parseInt(parcEl.value) || 2; const par = tipoEl.value === 'P';
        labelEl.textContent = par ? 'Valor de cada parcela (R$)' : (tipoEl.value === 'A' ? 'Valor mensal (R$)' : 'Valor (R$)');
        if (par && v > 0 && q > 1) { dicaEl.style.display = 'block'; dicaEl.textContent = `${q}x de ${brl(v)} = total de ${brl(v * q)}`; } else dicaEl.style.display = 'none';
    }
    function atualizarDicaPagador(el) { const b = el.closest('.pagador-block'); if (b) dicaParcela(b.querySelector('.valor-lanc'), b.querySelector('.tipo-lanc'), b.querySelector('.parcelas-lanc'), b.querySelector('.lbl-valor'), b.querySelector('.dica-total')); }
    function atualizarDicaPag() { const g = id => document.getElementById(id); dicaParcela(g('pag-valor'), g('pag-tipo'), g('pag-parcelas'), g('pag-lbl-valor'), g('pag-dica-total')); }

    function addPagador() {
        const id = Date.now();
        let pSelect = `<option value="" disabled selected>SELECIONE...</option>` + (db.pessoas || []).filter(p => !(db.pessoasInativas || []).includes(p)).sort().map(p => `<option value="${p}">${p}</option>`).join('');
        
        const html = `
        <div class="pagador-block" id="pag-${id}">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;"><strong style="font-size: 0.85rem; color: var(--primary);">👤 Divisão</strong><button class="btn-small btn-remove-pag" style="color:var(--danger); border:none; background:transparent; padding:0;" onclick="removerPagador('pag-${id}')"><span class="material-icons-outlined">close</span></button></div>
            <div class="form-group"><label>Quem vai pagar?</label><select class="form-input pessoa-lanc up-text" style="color:var(--primary); border-color:var(--primary);">${pSelect}</select></div>
            <div class="form-group"><label>Anotação específica (Opcional)</label><input type="text" class="form-input desc-lanc" placeholder="Ex: Tênis ou Mensalidade"></div>
            <div style="display: flex; gap: 10px;">
                <div class="form-group" style="flex:2; margin-bottom:0;"><label class="lbl-valor">Valor (R$)</label><div style="display: flex; gap: 6px;"><input type="number" class="form-input valor-lanc" step="0.01" oninput="atualizarDicaPagador(this)" style="color:var(--danger); padding:10px;"><button class="btn-primary" style="width: 45px; border-radius:10px;" onclick="abrirCalc(this)"><span class="material-icons-outlined">calculate</span></button></div></div>
                <div class="form-group" style="flex:1.5; margin-bottom:0;"><label>Tipo</label><select class="form-input tipo-lanc up-text" style="padding:12px 6px;" onchange="mudarTipoLancamentoGlobal(this, 'box-parcelas')"><option value="1">À VISTA</option><option value="P">PARCELADO</option><option value="A">MENSALIDADE</option></select></div>
                <div class="form-group box-parcelas" style="flex:0.8; margin-bottom:0; display:none;"><label>Vezes</label><input type="number" class="form-input parcelas-lanc" value="2" oninput="atualizarDicaPagador(this)" style="padding:10px;"></div>
            </div>
            <div class="dica-total" style="display:none; font-size:0.72rem; color:var(--text-light); margin-top:6px;"></div>
        </div>`;
        document.getElementById('pagadores-container').insertAdjacentHTML('beforeend', html);
    }
    function removerPagador(id) { document.getElementById(id).remove(); }

    function gerarMesVencimentoBase(mesBase, parcela) {
        const [a, m] = String(mesBase).split('-').map(Number);
        const d = new Date(a, (m - 1) + (parcela - 1), 1);
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    }

    function salvarCompra() {
        const descGlobal = document.getElementById('desc').value.trim(); const cartao = document.getElementById('cartao').value;
        const cat = document.getElementById('categoria-compra').value; const sub = canonSub(cat, document.getElementById('subcategoria-compra').value); const dtReal = document.getElementById('data-compra-exata').value; let dtRef = document.getElementById('data-compra-ref').value;
        if(!cartao || !cat || !dtRef || !dtReal) return toast('Preencha os campos gerais (Cartão, Categoria, Datas).', 'erro');
        const av = viradaDaCompra(cartao, dtReal); // sugestão informativa: a escolha confirmada pelo usuário continua editável
        if (av && av.virou && !av.semConferir && dtRef !== av.sugerido && confirm(`${cartao} — CONFERÊNCIA DO MÊS DE REFERÊNCIA\nFechamento do cartão: dia ${av.f}.\n\nData real da compra: ${dtReal.split('-').reverse().join('/')}.\nMês sugerido para a fatura: ${formatarMesAno(av.sugerido)}.\nMês que você selecionou: ${formatarMesAno(dtRef)}.\n\nATENÇÃO: o mês de referência define em qual fatura e nos controles financeiros esta compra será considerada. O calendário seguirá a mesma competência da Visão e exibirá o lançamento na data calculada pelo vencimento do cartão.\n\nOK = aceitar o mês sugerido (${formatarMesAno(av.sugerido)}).\nCancelar = manter o mês que você selecionou (${formatarMesAno(dtRef)}).\n\nConfira antes de salvar. Se precisar, você poderá corrigir o mês de referência na edição do lançamento.`)) { dtRef = av.sugerido; document.getElementById('data-compra-ref').value = dtRef; }

        const blocos = document.querySelectorAll('.pagador-block');
        if(blocos.length === 0) return toast('Adicione pelo menos um pagador.', 'erro');

        let transacoes = []; let idBase = Date.now(); let loop = 0;
        let cidD = null; if (base64Desp) { cidD = 'c_' + idBase; db.comprovantes = db.comprovantes || {}; db.comprovantes[cidD] = base64Desp; }
        
        blocos.forEach(b => {
            let p = b.querySelector('.pessoa-lanc').value; let descLoc = b.querySelector('.desc-lanc').value.trim();
            let v = parseFloat(b.querySelector('.valor-lanc').value.replace(',','.'));
            let tipo = b.querySelector('.tipo-lanc').value; let isAss = tipo === 'A';
            let parc = tipo === 'P' ? parseInt(b.querySelector('.parcelas-lanc').value)||2 : (isAss ? 36 : 1);
            
            if(!p || isNaN(v) || v<=0) return;
            let dFinal = descLoc || descGlobal || 'Compra Diversa';
            
            // Parcelado: o valor digitado é o de CADA parcela (2x de 100 = duas parcelas de 100)
            let valorCalculado = v;
            
            for(let i=1; i<=parc; i++) {
                let mRef = gerarMesVencimentoBase(dtRef, i);
                let dShow = (tipo === 'P' && parc > 1) ? `${dFinal} (${i}/${parc})` : dFinal;
                transacoes.push({ id: idBase + loop, desc: dShow, valor: parseFloat(valorCalculado.toFixed(2)), cartao, pessoa: p, dataCompra: dtReal, dataRef: mRef, categoria: cat, ...(sub ? { subcategoria: sub } : {}), comprovante: null, comprovanteId: cidD, isAssinatura: isAss, assinaturaId: isAss ? `ass_${idBase}_${p}` : null });
                loop++;
            }
        });

        if(transacoes.length === 0) return toast('Verifique se escolheu a PESSOA e informou um VALOR.', 'erro');
        db.despesas.push(...transacoes); salvarDB(); fecharModais(); atualizarTelaAtual(); sincronizarManual(true); toast('Lançado com sucesso!');
    }

    function registrarBaixa() {
        let p = document.getElementById('pag-pessoa').value; let desc = document.getElementById('pag-desc').value.trim() || 'Recebimento/Abatimento';
        let v = parseFloat(document.getElementById('pag-valor').value); let dtReal = document.getElementById('pag-data').value; let dtRef = document.getElementById('pag-data-ref').value;
        let tipo = document.getElementById('pag-tipo').value; let isAss = tipo === 'A';
        let parc = tipo === 'P' ? parseInt(document.getElementById('pag-parcelas').value)||2 : (isAss ? 36 : 1);

        if(!p || isNaN(v) || v<=0 || !dtReal || !dtRef) return toast('Preencha a pessoa, o valor e as datas.', 'erro');
        
        // Parcelado: o valor digitado é o de CADA parcela
        let valorCalculado = v;

        let tr = []; let idB = Date.now();
        let cidP = null; if (base64Pag) { cidP = 'c_' + idB; db.comprovantes = db.comprovantes || {}; db.comprovantes[cidP] = base64Pag; }
        for(let i=1; i<=parc; i++) {
            let mRef = gerarMesVencimentoBase(dtRef, i); let dShow = (tipo === 'P' && parc > 1) ? `${desc} (${i}/${parc})` : desc;
            tr.push({ id: idB + i, desc: dShow, pessoa: p, valor: parseFloat(valorCalculado.toFixed(2)), data: dtReal, dataRef: mRef, comprovante: null, comprovanteId: cidP, isAssinatura: isAss, assinaturaId: isAss ? `ass_p_${idB}_${p}` : null });
        }
        const aid = parseInt((document.getElementById('pag-acordo') || {}).value) || 0; // quitando um acordo: ele é marcado como pago e os juros param na data
        if (aid && tipo === '1') { const ac = db.despesas.find(x => x.id === aid); if (ac && !ac.pagoEm) { ac.pagoEm = dtReal; const tot = Math.round(getValorAjustadoEmprestimo(ac) * 100) / 100;
            if (Math.abs(tot - v) > 0.01 && !confirm(`O valor (${brl(v)}) é diferente do total do acordo nesta data (${brl(tot)}).\n\nMarcar o acordo como QUITADO mesmo assim?`)) { delete ac.pagoEm; return; }
            tr[0].acordoPagoId = ac.id; } }
        db.pagamentos.push(...tr); salvarDB(); fecharModais(); atualizarTelaAtual(); sincronizarManual(true); toast(aid ? 'Recebimento confirmado: acordo quitado!' : 'Recebimento confirmado!');
    }

    function calcularParcelaEmpPorTotal() {
        let t = parseFloat(document.getElementById('emp-val-total').value)||0; let q = parseInt(document.getElementById('emp-qtd-parc').value)||1;
        if(t>0 && q>0) document.getElementById('emp-val-parc').value = (t/q).toFixed(2);
        atualizarExemploJuros();
    }

    function registrarEmprestimo() {
        let p = document.getElementById('emp-pessoa').value; let desc = document.getElementById('emp-desc').value.trim() || 'Acordo / Dinheiro';
        let v = parseFloat(document.getElementById('emp-val-parc').value); let qtd = parseInt(document.getElementById('emp-qtd-parc').value)||1;
        let dtReal = document.getElementById('emp-data').value; let dtRef = document.getElementById('emp-data-ref').value;
        
        let jV = parseFloat(document.getElementById('emp-juros-valor').value)||0;
        let jDias = parseInt(document.getElementById('emp-juros-dias').value), jCiclo = parseInt(document.getElementById('emp-juros-ciclo').value); // prazo 0 vale 0 (sem prazo)
        let jRegra = jV > 0 ? { tolerancia: (isNaN(jDias) || jDias < 0) ? 0 : jDias, ciclo: jCiclo > 0 ? jCiclo : 7, tipo: document.getElementById('emp-juros-tipo').value, valor: jV } : null;

        if(!p || isNaN(v) || v<=0 || !dtReal || !dtRef) return toast('Preencha pessoa, valor e datas.', 'erro');
        let tr = []; let idB = Date.now();
        for(let i=1; i<=qtd; i++) {
            let mRef = gerarMesVencimentoBase(dtRef, i); let dShow = qtd > 1 ? `${desc} (${i}/${qtd})` : desc;
            tr.push({ id: idB + i, desc: dShow, pessoa: p, valor: v, dataCompra: dtReal, dataRef: mRef, categoria: '💸 Dinheiro', cartao: null, isEmprestimo: true, emprestimoId: `emp_${idB}_${p}`, jurosRegra: jRegra });
        }
        db.despesas.push(...tr); salvarDB(); fecharModais(); atualizarTelaAtual(); sincronizarManual(true); toast('Acordo registrado!');
    }

    /* ================= FOTOS (COMPROVANTES) ================= */
    function processarImagem(inp, pId, bId, varName) {
        let f = inp.files[0]; if(!f) return;
        const r = new FileReader(); r.readAsDataURL(f);
        r.onload = ev => {
            const img = new Image(); img.src = ev.target.result;
            img.onload = () => {
                const cv = document.createElement('canvas'); let scale = 600/img.width; if(scale>1) scale=1;
                cv.width = img.width*scale; cv.height = img.height*scale;
                cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
                let b64 = cv.toDataURL('image/jpeg', 0.4);
                if(varName==='base64Desp') base64Desp = b64; else base64Pag = b64;
                document.getElementById(pId).src = b64; document.getElementById(pId).style.display = 'block'; document.getElementById(bId).style.display = 'block';
            }
        }
    }
    function removerImagem(pId, inpId, bId, varName) {
        if(varName==='base64Desp') base64Desp = null; else base64Pag = null;
        document.getElementById(inpId).value = ''; document.getElementById(pId).style.display = 'none'; document.getElementById(bId).style.display = 'none';
    }

    /* ================= EDIÇÃO MODAL DIRETA ================= */
    function getGroupKey(d) { if(d.isAssinatura) return d.assinaturaId; if(d.isEmprestimo) return d.emprestimoId; let baseDesc = (d.desc||'').replace(/\(\d+\/\d+\)/, '').trim(); return d.cartao ? `${baseDesc}_${d.cartao}_${d.dataCompra}` : `PAG_${baseDesc}_${d.pessoa}_${d.data}`; }

    function abrirEdicao(id, tipo) {
        setTimeout(() => prepararBoxAcordo(id, tipo), 0);
        document.getElementById('edit-id').value = id; document.getElementById('edit-tipo').value = tipo;
        document.getElementById('box-edit-parcelas').style.display = 'none'; document.getElementById('box-edit-comprovante').style.display = 'none';
        
        if(tipo === 'desp') {
            let d = db.despesas.find(x => x.id === id); if(!d) return;
            document.getElementById('edit-title').innerText = d.isEmprestimo ? "EDITAR $ LANÇAMENTO" : "EDITAR COMPRA";
            let mP = d.desc.match(/\((\d+)\/(\d+)\)/);
            if(d.isAssinatura || d.isEmprestimo) { document.getElementById('edit-desc').value = d.desc; document.getElementById('edit-parc-original-key').value = getGroupKey(d); }
            else if(mP) { document.getElementById('edit-desc').value = d.desc.replace(mP[0], '').trim(); document.getElementById('box-edit-parcelas').style.display = 'grid'; document.getElementById('edit-parc-atual').value = mP[1]; document.getElementById('edit-parc-total').value = mP[2]; document.getElementById('edit-parc-original-key').value = getGroupKey(d); }
            else { document.getElementById('edit-desc').value = d.desc; }
            
            document.getElementById('edit-valor').value = d.valor; document.getElementById('edit-cat').value = d.categoria||''; document.getElementById('edit-subcat').value = d.subcategoria || ''; atualizarListaSubcat(d.categoria || '');
            document.getElementById('edit-pessoa').value = d.pessoa; document.getElementById('edit-cartao').value = d.cartao||'';
            document.getElementById('edit-data-real').value = d.dataCompra||''; document.getElementById('edit-data-ref').value = d.dataRef;
            document.getElementById('box-edit-cat').style.display = d.isEmprestimo ? 'none' : 'block'; document.getElementById('box-edit-subcat').style.display = d.isEmprestimo ? 'none' : 'block'; document.getElementById('box-edit-cartao').style.display = d.isEmprestimo ? 'none' : 'block';
            document.getElementById('edit-label-data-real').innerText = "DATA EXATA";
            if(obterComprovante(d)) { document.getElementById('edit-preview-comp').src = obterComprovante(d); document.getElementById('box-edit-comprovante').style.display = 'block'; }
        } else {
            let pg = db.pagamentos.find(x => x.id === id); if(!pg) return;
            document.getElementById('edit-title').innerText = "EDITAR RECEBIDO";
            let mP = (pg.desc||'').match(/\((\d+)\/(\d+)\)/);
            if(pg.isAssinatura) { document.getElementById('edit-desc').value = pg.desc; document.getElementById('edit-parc-original-key').value = getGroupKey(pg); }
            else if(mP) { document.getElementById('edit-desc').value = pg.desc.replace(mP[0], '').trim(); document.getElementById('box-edit-parcelas').style.display = 'grid'; document.getElementById('edit-parc-atual').value = mP[1]; document.getElementById('edit-parc-total').value = mP[2]; document.getElementById('edit-parc-original-key').value = getGroupKey(pg); }
            else { document.getElementById('edit-desc').value = pg.desc||'Recebimento'; }
            
            document.getElementById('edit-valor').value = pg.valor; document.getElementById('edit-pessoa').value = pg.pessoa;
            document.getElementById('edit-data-real').value = pg.data||''; document.getElementById('edit-data-ref').value = pg.dataRef || pg.data.substring(0,7);
            document.getElementById('box-edit-cat').style.display = 'none'; document.getElementById('box-edit-subcat').style.display = 'none'; document.getElementById('box-edit-cartao').style.display = 'none';
            document.getElementById('edit-label-data-real').innerText = "DATA DE ENTRADA";
            if(obterComprovante(pg)) { document.getElementById('edit-preview-comp').src = obterComprovante(pg); document.getElementById('box-edit-comprovante').style.display = 'block'; }
        }
        
        document.getElementById('modal-overlay').classList.add('open'); document.getElementById('modal-edicao').classList.add('open');
    }

    function salvarEdicaoModal() {
        let id = parseInt(document.getElementById('edit-id').value); let tipo = document.getElementById('edit-tipo').value;
        let v = parseFloat(document.getElementById('edit-valor').value.replace(',','.')); if(isNaN(v)) return alert("Valor inválido");
        
        let arr = tipo === 'desp' ? db.despesas : db.pagamentos;
        let obj = arr.find(x => x.id === id); if(!obj) return;
        
        let isParc = document.getElementById('box-edit-parcelas').style.display !== 'none';
        let isAss = obj.isAssinatura; let isEmp = obj.isEmprestimo;
        let origKey = document.getElementById('edit-parc-original-key').value;
        let dB = document.getElementById('edit-desc').value.trim() || 'Lançamento';
        let p = document.getElementById('edit-pessoa').value; let dReal = document.getElementById('edit-data-real').value; let dRef = document.getElementById('edit-data-ref').value;
        let c = document.getElementById('edit-cartao').value; let cat = document.getElementById('edit-cat').value;
        const sub = canonSub(cat, document.getElementById('edit-subcat').value), defSub = o => { if (sub) o.subcategoria = sub; else delete o.subcategoria; };
        
        let nA = isParc ? parseInt(document.getElementById('edit-parc-atual').value) : null;
        let nT = isParc ? parseInt(document.getElementById('edit-parc-total').value) : null;

        if (isEmp) {
            // Acordo/dinheiro: altera só este registro e, se quiser, atualiza (sem recriar) as parcelas seguintes
            const RE_SUF = /\s*\((\d+)\/(\d+)\)\s*$/;
            obj.desc = dB; obj.valor = v; obj.pessoa = p; obj.dataRef = dRef; obj.dataCompra = dReal;
            let seguintes = arr.filter(x => x.id !== obj.id && getGroupKey(x) === origKey && x.dataRef > obj.dataRef);
            if (seguintes.length && confirm(`Aplicar valor, pessoa e descrição também às ${seguintes.length} parcelas seguintes deste acordo?`)) {
                const baseNova = dB.replace(RE_SUF, '').trim();
                seguintes.forEach(x => { const m = (x.desc || '').match(RE_SUF); x.desc = m ? `${baseNova} (${m[1]}/${m[2]})` : baseNova; x.valor = v; x.pessoa = p; x.dataCompra = dReal; });
            }
            salvarDB(); fecharModais(); atualizarTelaAtual(); sincronizarManual(true); return;
        }
        if((isParc || isAss) && confirm("Deseja aplicar essa alteração para os meses seguintes também?")) {
            let idsDel = arr.filter(x => getGroupKey(x) === origKey && x.dataRef > obj.dataRef).map(x => x.id);
            if(tipo === 'desp') db.despesas = db.despesas.filter(x => !idsDel.includes(x.id));
            else db.pagamentos = db.pagamentos.filter(x => !idsDel.includes(x.id));
            
            obj.desc = (isParc||isEmp) ? `${dB} (${nA}/${nT})` : dB; obj.valor = v; obj.pessoa = p; obj.dataRef = dRef;
            if(tipo === 'desp') { obj.cartao = c; obj.categoria = cat; defSub(obj); obj.dataCompra = dReal; } else { obj.data = dReal; }
            
            let extra = isParc ? (nT - nA) : 36; let currRef = dRef; let bId = Date.now();
            for(let i=1; i<=extra; i++) {
                currRef = gerarMesVencimentoBase(currRef, 2); 
                let oNew = { id: bId+i, desc: (isParc||isEmp) ? `${dB} (${nA+i}/${nT})` : dB, valor: v, pessoa: p, dataRef: currRef, isAssinatura: isAss, isEmprestimo: isEmp, assinaturaId: obj.assinaturaId, emprestimoId: obj.emprestimoId };
                if(tipo === 'desp') { oNew.cartao = c; oNew.categoria = cat; defSub(oNew); oNew.dataCompra = dReal; db.despesas.push(oNew); } else { oNew.data = dReal; db.pagamentos.push(oNew); }
            }
        } else {
            obj.desc = (isParc||isEmp) ? `${dB} (${nA}/${nT})` : dB; obj.valor = v; obj.pessoa = p; obj.dataRef = dRef;
            if(tipo === 'desp') { obj.cartao = c; obj.categoria = cat; defSub(obj); obj.dataCompra = dReal; } else { obj.data = dReal; }
        }
        salvarDB(); fecharModais(); atualizarTelaAtual(); sincronizarManual(true);
    }

    function excluirLançamentoModal() {
        let id = parseInt(document.getElementById('edit-id').value); let tipo = document.getElementById('edit-tipo').value;
        let arr = tipo === 'desp' ? db.despesas : db.pagamentos;
        let obj = arr.find(x => x.id === id); if(!obj) return;
        
        if ((obj.desc.match(/\(\d+\/\d+\)/) || obj.isAssinatura || obj.isEmprestimo) && confirm("Deseja apagar TODAS AS COBRANÇAS FUTURAS deste lançamento também?")) {
            let k = getGroupKey(obj);
            let idsDel = arr.filter(x => getGroupKey(x) === k && x.dataRef >= obj.dataRef).map(x => x.id);
            if(tipo === 'desp') db.despesas = db.despesas.filter(x => !idsDel.includes(x.id));
            else db.pagamentos = db.pagamentos.filter(x => !idsDel.includes(x.id));
        } else {
            if(confirm("Deseja apagar este registro?")) {
                if(tipo === 'desp') db.despesas = db.despesas.filter(x => x.id !== id);
                else db.pagamentos = db.pagamentos.filter(x => x.id !== id);
            }
        }
        salvarDB(); fecharModais(); atualizarTelaAtual(); sincronizarManual(true);
    }

    /* ================= CADASTRAS GLOBAIS (LIVRES PARA TODOS NA TELA DE AJUSTES) ================= */
    const emojis = ["💳","💰","🏦","🛍️","🚗","💊","🍕","🏠","💸","👨","👩","🐶","🐱","📱"];
    function inserirEmoji(btn, inputId) {
        let current = btn.innerText;
        if(current === "😀") {
            let picker = document.createElement('div');
            picker.style.cssText = 'position:absolute; background:var(--surface); border:1px solid var(--border); padding:8px; border-radius:12px; display:grid; grid-template-columns:repeat(5, 1fr); gap:6px; margin-top:45px; z-index:100; box-shadow:0 4px 12px rgba(0,0,0,0.2);';
            picker.innerHTML = emojis.map(e => `<span style="font-size:1.4rem; cursor:pointer;" onclick="document.getElementById('${inputId}').value = '${e} ' + document.getElementById('${inputId}').value; this.parentNode.remove();">${e}</span>`).join('');
            btn.parentNode.appendChild(picker);
            setTimeout(() => { document.addEventListener('click', function f(ev) { if(!picker.contains(ev.target)) { picker.remove(); document.removeEventListener('click', f); } }); }, 100);
        }
    }

    function carregarEdicaoPessoasSimples() {
        let html = '';
        db.pessoas.sort().forEach(p => {
            let inativo = (db.pessoasInativas||[]).includes(p);
            html += `<div style="display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid var(--border);">
                <div><strong>${p}</strong> ${inativo ? '<span style="color:var(--danger); font-size:0.7rem;">(Inativo)</span>' : ''}</div>
                <div style="display:flex; gap:6px;">
                    <button class="btn-small" style="color:var(--primary);" onclick="editarPessoa('${p}')"><span class="material-icons-outlined" style="font-size:1rem;">edit</span></button>
                    ${true ? `<button class="btn-small" style="color:var(--text);" onclick="toggleAtivoPessoa('${p}')"><span class="material-icons-outlined" style="font-size:1rem;">${inativo?'visibility_off':'visibility'}</span></button>` : ''}
                </div>
            </div>`;
        });
        document.getElementById('lista-edit-pessoas-simples').innerHTML = html;
    }
    function addPessoaSimples() { let n = document.getElementById('nova-pessoa-simples').value.trim(); if(n && !db.pessoas.includes(n.toUpperCase())) { db.pessoas.push(n.toUpperCase()); salvarDB(); carregarSelectsGerais(); document.getElementById('nova-pessoa-simples').value=''; } }
    function editarPessoa(p) { let n = prompt(`Novo nome para "${p}":`, p); if(n && n.trim() && n.toUpperCase() !== p) { let nv = n.toUpperCase(); db.pessoas[db.pessoas.indexOf(p)] = nv; db.despesas.forEach(d=>{if(d.pessoa===p) d.pessoa=nv;}); db.pagamentos.forEach(d=>{if(d.pessoa===p) d.pessoa=nv;}); if(db.usuarios) { let u = db.usuarios.find(x => x.nome === p); if(u) u.nome = nv; } salvarDB(); carregarSelectsGerais(); sincronizarManual(true); } }
    function toggleAtivoPessoa(p) { if(!db.pessoasInativas) db.pessoasInativas = []; if(db.pessoasInativas.includes(p)) db.pessoasInativas = db.pessoasInativas.filter(x => x !== p); else db.pessoasInativas.push(p); salvarDB(); carregarEdicaoPessoasSimples(); }

    function diaValido(v) { const n = parseInt(v); return n >= 1 && n <= 31 ? n : null; }
    function escHtml(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
    // Melhor dia: o que foi informado; se vazio, o dia seguinte ao fechamento
    function cartaoMelhorDia(c) { const m = diaValido(c.melhorDia); if (m) return m; const f = diaValido(c.fechamento); return f && f < 31 ? f + 1 : 1; }
    // Cartão que ainda está com os dias padrão (25/5) e nunca foi conferido: não gera aviso para não avisar errado
    function cartaoSemConferir(c) { return typeof c === 'object' && !c.conferido && parseInt(c.fechamento) === 25 && parseInt(c.vencimento) === 5; }

    function carregarEdicaoCartoes() {
        let html = '';
        db.cartoes.sort((a,b) => (a.nome||a).localeCompare(b.nome||b)).forEach(c => {
            let nome = c.nome || c; let inativo = (db.cartoesInativos||[]).includes(nome);
            const obj = typeof c === 'object' ? c : { nome: c };
            const dias = diaValido(obj.fechamento) && diaValido(obj.vencimento) ? `Fecha dia ${obj.fechamento} • Vence dia ${obj.vencimento} • Melhor dia ${cartaoMelhorDia(obj)}${obj.melhorDia ? '' : ' (auto)'}` : 'Dias não informados';
            const aviso = cartaoSemConferir(obj) ? `<div style="color:var(--primary); font-size:0.7rem; margin-top:2px;">⚠️ Dias padrão: confira no lápis (sem aviso até conferir)</div>` : '';
            html += `<div style="display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid var(--border);">
                <div><strong>${escHtml(nome)}</strong> ${inativo ? '<span style="color:var(--danger); font-size:0.7rem;">(Inativo)</span>' : ''}<div style="color:var(--text-light); font-size:0.72rem; margin-top:2px;">${dias}</div>${aviso}</div>
                <div style="display:flex; gap:6px;">
                    <button class="btn-small" style="color:var(--primary);" onclick="abrirEdicaoCartao(decodeURIComponent('${encodeURIComponent(nome)}'))"><span class="material-icons-outlined" style="font-size:1rem;">edit</span></button>
                    ${true ? `<button class="btn-small" style="color:var(--text);" onclick="toggleAtivoCartao('${nome}')"><span class="material-icons-outlined" style="font-size:1rem;">${inativo?'visibility_off':'visibility'}</span></button>` : ''}
                </div>
            </div>`;
        });
        document.getElementById('lista-edit-cartoes').innerHTML = html;
    }
    function addCartao() {
        const n = document.getElementById('novo-cartao-nome').value.trim().toUpperCase();
        if (!n) return toast('Informe o nome do cartão.', 'erro');
        if (db.cartoes.find(x => (x.nome||x) === n)) return toast('Esse cartão já existe.', 'erro');
        const f = diaValido(document.getElementById('novo-cartao-fecha').value), v = diaValido(document.getElementById('novo-cartao-vence').value);
        if (!f || !v) return toast('Informe o dia de fechamento e o de vencimento (1 a 31).', 'erro');
        const mTxt = document.getElementById('novo-cartao-melhor').value.trim(); const m = mTxt === '' ? null : diaValido(mTxt);
        if (mTxt !== '' && !m) return toast('Melhor dia: de 1 a 31 ou deixe vazio.', 'erro');
        db.cartoes.push({ nome: n, fechamento: f, vencimento: v, melhorDia: m, conferido: true });
        salvarDB(); carregarSelectsGerais(); sincronizarManual(true);
        ['novo-cartao-nome', 'novo-cartao-fecha', 'novo-cartao-vence', 'novo-cartao-melhor'].forEach(id => document.getElementById(id).value = '');
        toast('Cartão adicionado!');
    }
    function abrirEdicaoCartao(nome) {
        const c = db.cartoes.find(x => (x.nome||x) === nome); if (!c) return;
        const o = typeof c === 'object' ? c : { nome: c };
        document.getElementById('ec-nome-orig').value = nome; document.getElementById('ec-nome').value = nome;
        document.getElementById('ec-fecha').value = o.fechamento || ''; document.getElementById('ec-vence').value = o.vencimento || '';
        document.getElementById('ec-melhor').value = o.melhorDia || '';
        document.getElementById('modal-overlay').classList.add('open'); document.getElementById('modal-cartao').classList.add('open');
    }
    function salvarCartaoEditado() {
        const orig = document.getElementById('ec-nome-orig').value;
        const idx = db.cartoes.findIndex(x => (x.nome||x) === orig); if (idx < 0) return fecharModais();
        const nome = document.getElementById('ec-nome').value.trim().toUpperCase();
        const f = diaValido(document.getElementById('ec-fecha').value), v = diaValido(document.getElementById('ec-vence').value);
        const mTxt = document.getElementById('ec-melhor').value.trim(); const m = mTxt === '' ? null : diaValido(mTxt);
        if (!nome) return toast('Informe o nome do cartão.', 'erro');
        if (!f || !v) return toast('Fechamento e vencimento: informe um dia de 1 a 31.', 'erro');
        if (mTxt !== '' && !m) return toast('Melhor dia: de 1 a 31 ou deixe vazio.', 'erro');
        if (nome !== orig && db.cartoes.some(x => (x.nome||x) === nome)) return toast('Já existe um cartão com esse nome.', 'erro');
        let c = db.cartoes[idx]; if (typeof c !== 'object') c = db.cartoes[idx] = { nome: c };
        if (nome !== orig) {
            db.despesas.forEach(d => { if (d.cartao === orig) d.cartao = nome; });
            db.cartoesInativos = (db.cartoesInativos || []).map(x => x === orig ? nome : x);
            cartoesSelCal = cartoesSelCal.map(x => x === orig ? nome : x); cartoesSelExt = cartoesSelExt.map(x => x === orig ? nome : x);
            const cfg = pushCfg(currentUser); if (Array.isArray(cfg.listaCartoes)) { cfg.listaCartoes = cfg.listaCartoes.map(x => x === orig ? nome : x); localStorage.setItem('gc_push_cfg_' + currentUser.id, JSON.stringify(cfg)); }
        }
        c.nome = nome; c.fechamento = f; c.vencimento = v; c.melhorDia = m; c.conferido = true;
        salvarDB(); fecharModais(); carregarSelectsGerais(); atualizarTelaAtual(); sincronizarManual(true); toast('Cartão atualizado!');
    }
    function toggleAtivoCartao(c) { if(!db.cartoesInativos) db.cartoesInativos = []; if(db.cartoesInativos.includes(c)) db.cartoesInativos = db.cartoesInativos.filter(x => x !== c); else db.cartoesInativos.push(c); salvarDB(); carregarSelectsGerais(); }

    function carregarEdicaoCategorias() {
        let html = '';
        db.categorias.sort().forEach(cat => {
            let inativo = (db.categoriasInativas||[]).includes(cat);
            html += `<div style="display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid var(--border);">
                <div><strong>${cat}</strong> ${inativo ? '<span style="color:var(--danger); font-size:0.7rem;">(Inativo)</span>' : ''}</div>
                <div style="display:flex; gap:6px;">
                    <button class="btn-small" style="color:var(--primary);" onclick="editarCategoria('${cat}')"><span class="material-icons-outlined" style="font-size:1rem;">edit</span></button>
                    ${true ? `<button class="btn-small" style="color:var(--text);" onclick="toggleAtivoCategoria('${cat}')"><span class="material-icons-outlined" style="font-size:1rem;">${inativo?'visibility_off':'visibility'}</span></button>` : ''}
                </div>
            </div>`;
        });
        document.getElementById('lista-edit-categorias').innerHTML = html;
    }
    function addCategoria() { let n = document.getElementById('nova-categoria').value.trim(); if(n && !db.categorias.includes(n.toUpperCase())) { db.categorias.push(n.toUpperCase()); salvarDB(); carregarSelectsGerais(); document.getElementById('nova-categoria').value=''; } }
    function editarCategoria(c) { let n = prompt(`Nova categoria:`, c); if(n && n.trim() && n.toUpperCase() !== c) { let nv = n.toUpperCase(); db.categorias[db.categorias.indexOf(c)] = nv; db.despesas.forEach(d=>{if(d.categoria===c) d.categoria=nv;}); salvarDB(); carregarSelectsGerais(); sincronizarManual(true); } }
    function toggleAtivoCategoria(c) { if(!db.categoriasInativas) db.categoriasInativas = []; if(db.categoriasInativas.includes(c)) db.categoriasInativas = db.categoriasInativas.filter(x => x !== c); else db.categoriasInativas.push(c); salvarDB(); carregarSelectsGerais(); }

    /* ================= PUSH E BACKUP DO PERFIL ================= */
    /* ================= AVISOS (PUSH) COM O APP ABERTO — cada usuário configura o seu ================= */
    const PUSH_PADRAO = { ativo: true, compras: true, comprasHora: '21:00', soSeNaoLancou: true, cartoes: true, acordos: true, cartoesHora: '09:00', diasAntes: 3, melhorDia: true, listaCartoes: null, bloqueio: '5' };
    const pushPad = n => String(n).padStart(2, '0');
    function pushCfg(user) { try { return Object.assign({}, PUSH_PADRAO, JSON.parse(localStorage.getItem('gc_push_cfg_' + user.id) || '{}')); } catch (e) { return Object.assign({}, PUSH_PADRAO); } }
    function pushHoje(agora) { return `${agora.getFullYear()}-${pushPad(agora.getMonth() + 1)}-${pushPad(agora.getDate())}`; } // data LOCAL (não UTC)
    function ultimoDiaMes(ano, mes0) { return new Date(ano, mes0 + 1, 0).getDate(); }
    // Dias até o próximo "dia X" do mês (hoje = 0); meses curtos usam o último dia
    function diasAteDia(agora, dia) {
        const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
        let a = hoje.getFullYear(), m = hoje.getMonth();
        let alvo = new Date(a, m, Math.min(dia, ultimoDiaMes(a, m)));
        if (alvo < hoje) { m++; if (m > 11) { m = 0; a++; } alvo = new Date(a, m, Math.min(dia, ultimoDiaMes(a, m))); }
        return Math.round((alvo - hoje) / 86400000);
    }
    function cartoesAtivosNomes() { return (db.cartoes || []).filter(c => !(db.cartoesInativos || []).includes(c.nome || c)).map(c => c.nome || c); }
    // Cartões acompanhados: os escolhidos no Ajuste; sem escolha, todos os SEUS cartões ativos
    function pushCartoesSeguidos(cfg) { const ativos = cartoesAtivosNomes(); return Array.isArray(cfg.listaCartoes) ? cfg.listaCartoes.filter(n => ativos.includes(n)) : ativos; }
    // Parcelas de acordos ($) que vencem de hoje até "diasAntes" dias (dia = dia da data do lançamento; mês = mês de referência)
    function acordosAVencer(agora, diasAntes) {
        const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate()); const out = [];
        db.despesas.forEach(d => {
            if (!d.isEmprestimo || d.pagoEm) return; // acordo já pago: sem aviso
            const ref = d.dataRefOrig || d.dataRef; if (!ref) return; // vencimento ORIGINAL (a parcela pode ter passado de mês enquanto não é paga)
            const [a, m] = ref.split('-').map(Number); const dia = d.dataCompra ? parseInt(d.dataCompra.split('-')[2]) : 10;
            const venc = new Date(a, m - 1, Math.min(dia || 10, ultimoDiaMes(a, m - 1)));
            const dias = Math.round((venc - hoje) / 86400000);
            if (dias >= 0 && dias <= diasAntes) out.push({ d, dias });
            else if (dias < 0 && (ref >= '2026-09' || d.jurosRegra)) out.push({ d, dias }); // vencido e ainda em aberto (com juros, ou de set/26 em diante)
        });
        return out.sort((x, y) => x.dias - y.dias); // os mais atrasados primeiro
    }
    // Calcula o que avisar hoje (função pura, sem horário nem "já enviado")
    function pushCalcular(cfg, agora, opts) {
        opts = opts || {}; const out = { compras: null, cartoes: [], acordos: [] };
        if (cfg.compras) {
            const hoje = pushHoje(agora); const jaLancou = db.despesas.some(d => d.dataCompra === hoje);
            if (opts.ignorarJaLancou || !(cfg.soSeNaoLancou && jaLancou)) out.compras = '📝 Hora de lançar as compras de hoje!';
        }
        const diasAntes = Math.max(0, parseInt(cfg.diasAntes) || 0);
        if (cfg.cartoes) {
            const seguidos = pushCartoesSeguidos(cfg);
            db.cartoes.forEach(c => {
                const nome = c.nome || c; if (typeof c !== 'object' || !seguidos.includes(nome) || cartaoSemConferir(c)) return;
                const v = diaValido(c.vencimento);
                if (v) {
                    const dias = diasAteDia(agora, v);
                    if (dias === 0) out.cartoes.push(`⚠️ ${nome}: VENCE HOJE!`);
                    else if (dias <= diasAntes) out.cartoes.push(`⏰ ${nome}: vence ${dias === 1 ? 'amanhã' : 'em ' + dias + ' dias'} (dia ${v})`);
                }
                if (cfg.melhorDia && diaValido(c.fechamento) && agora.getDate() === Math.min(diaValido(c.fechamento), ultimoDiaMes(agora.getFullYear(), agora.getMonth()))) out.cartoes.push(`🔄 ${nome}: a fatura FECHA HOJE (dia ${diaValido(c.fechamento)}). Melhor dia de compra: dia ${cartaoMelhorDia(c)}.`);
                if (cfg.melhorDia && diaValido(c.fechamento) && agora.getDate() === Math.min(cartaoMelhorDia(c), ultimoDiaMes(agora.getFullYear(), agora.getMonth()))) out.cartoes.push(`✅ ${nome}: melhor dia para comprar!`);
                if (diaValido(c.fechamento) && diaValido(c.vencimento)) { const hojeD = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate()); faturasDoCartao(c, hojeD, db.despesas).filter(f => f.vencida && f.itens.length).slice(0, 3).forEach(f => out.cartoes.push(`🔴 ${nome}: fatura de ${formatarMesAno(f.ref)} VENCIDA há ${-diasEntre(f.venc, hojeD)} dia(s) — ${brl(f.total)}`)); }
            });
        }
        if (cfg.acordos) {
            const lista = acordosAVencer(agora, diasAntes);
            lista.slice(0, 6).forEach(({ d, dias }) => {
                const m = (d.desc || '').match(/\((\d+)\/(\d+)\)\s*$/); const base = (d.desc || 'Acordo').replace(/\s*\(\d+\/\d+\)\s*$/, '').trim();
                const quando = dias < 0 ? `VENCIDO há ${-dias} dia${dias === -1 ? '' : 's'}` : (dias === 0 ? 'VENCE HOJE' : dias === 1 ? 'vence amanhã' : 'vence em ' + dias + ' dias');
                out.acordos.push(`💲 ${base}${m ? ' ' + m[1] + '/' + m[2] : ''} (${d.pessoa}): ${quando} — ${brl(getValorAjustadoEmprestimo(d))}${dias < 0 && d.jurosRegra ? ' (com juros)' : ''}`);
            });
            if (lista.length > 6) out.acordos.push(`…e mais ${lista.length - 6} acordo(s) vencido(s) ou a vencer.`);
        }
        return out;
    }

    function mostrarAvisoApp(secoes) {
        let el = document.getElementById('aviso-app');
        if (!el) { el = document.createElement('div'); el.id = 'aviso-app'; el.style.cssText = 'position:fixed; top:calc(10px + env(safe-area-inset-top)); left:50%; transform:translateX(-50%); width:min(440px, calc(100vw - 20px)); z-index:99998; box-sizing:border-box; background:var(--surface); color:var(--text); border:1px solid var(--primary); border-radius:14px; padding:12px 14px; box-shadow:0 8px 24px rgba(0,0,0,.35); font-size:0.85rem;'; document.body.appendChild(el); }
        const temLancar = secoes.some(x => x.acao === 'lancar');
        el.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;"><div style="flex:1;">${secoes.map(x => `<div style="margin-bottom:6px;"><strong style="color:var(--primary);">${escHtml(x.titulo)}</strong><div style="margin-top:4px; line-height:1.5;">${x.linhas.map(escHtml).join('<br>')}</div></div>`).join('')}${temLancar ? `<button class="btn btn-primary" style="padding:8px; margin-top:4px;" onclick="document.getElementById('aviso-app').remove(); abrirModalLancamento();">＋ LANÇAR COMPRA</button>` : ''}${secoes.filter(x => x.botao).map(x => `<button class="btn btn-primary" style="padding:8px; margin-top:4px;" onclick="document.getElementById('aviso-app').remove(); ${x.botao.js}">${x.botao.texto}</button>`).join('')}</div><span class="material-icons-outlined" style="cursor:pointer; color:var(--text-light);" onclick="document.getElementById('aviso-app').remove()">close</span></div>`;
    }
    function pushNotificar(titulo, corpo) {
        if (!('Notification' in window) || Notification.permission !== 'granted') return;
        const opts = { body: corpo, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'cc-' + titulo };
        const direto = () => { try { new Notification(titulo, opts); } catch (e) {} };
        if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(reg => reg && reg.showNotification ? reg.showNotification(titulo, opts) : direto()).catch(direto);
        else direto();
    }
    function pushEntregar(secoes) {
        if (!secoes.length) return;
        if (document.visibilityState === 'visible') mostrarAvisoApp(secoes);
        else secoes.forEach(x => pushNotificar(x.titulo, x.linhas.join('\n')));
    }
    // Roda a cada 30s e sempre que o app volta para a tela; cada aviso sai no máximo 1x por dia, a partir do horário escolhido
    function pushVerificar(agoraTeste) {
        if (!currentUser || bloqueado()) return;
        const cfg = pushCfg(currentUser); if (!cfg.ativo) return;
        const podeNotificar = ('Notification' in window) && Notification.permission === 'granted';
        if (document.visibilityState !== 'visible' && !podeNotificar) return; // sem como mostrar: espera o app voltar para a tela
        const agora = agoraTeste || new Date(); const hoje = pushHoje(agora); const hm = pushPad(agora.getHours()) + ':' + pushPad(agora.getMinutes());
        const marca = t => 'gc_push_' + t + '_' + currentUser.id; const secoes = [];
        if (cfg.compras && hm >= cfg.comprasHora && localStorage.getItem(marca('compras')) !== hoje) {
            localStorage.setItem(marca('compras'), hoje);
            const r = pushCalcular(Object.assign({}, cfg, { cartoes: false }), agora);
            if (r.compras) secoes.push({ titulo: 'GestCard — Compras do dia', linhas: [r.compras], acao: 'lancar' });
        }
        if ((cfg.cartoes || cfg.acordos) && hm >= cfg.cartoesHora && localStorage.getItem(marca('cartoes')) !== hoje) {
            localStorage.setItem(marca('cartoes'), hoje);
            const r = pushCalcular(Object.assign({}, cfg, { compras: false }), agora); const linhas = r.cartoes.concat(r.acordos);
            if (linhas.length) secoes.push({ titulo: 'GestCard — Cartões e acordos', linhas });
        }
        pushEntregar(secoes);
    }
    let pushTimer = null;
    function iniciarPushDiario() {
        if (pushTimer) clearInterval(pushTimer);
        pushTimer = setInterval(() => pushVerificar(), 30000);
        pushVerificar();
    }
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pushVerificar(); });

    /* ================= MENU AJUSTE (por usuário) ================= */
    function toggleAcc(head) { head.parentElement.classList.toggle('open'); }
    function abrirAjuste() { if (!currentUser) return; mudarTela('config', 'Ajuste'); window.scrollTo(0, 0); }
    function textoPermissaoAvisos() {
        if (!('Notification' in window)) return 'Este navegador não tem notificações do celular; os avisos aparecem dentro do app.';
        return { granted: 'Notificações do celular: permitidas ✅', denied: 'Notificações do celular: bloqueadas (libere nas configurações do navegador)', default: 'Notificações do celular: ainda não permitidas' }[Notification.permission];
    }
    function pedirPermissaoAvisos() {
        if (!('Notification' in window)) return toast('Sem suporte a notificações neste navegador.', 'erro');
        Notification.requestPermission().then(() => { document.getElementById('aj-permissao').innerText = textoPermissaoAvisos(); toast(Notification.permission === 'granted' ? 'Notificações permitidas!' : 'Permissão não concedida.', Notification.permission === 'granted' ? 'ok' : 'erro'); });
    }
    function carregarAjusteForm() {
        if (!currentUser) return;
        const cfg = pushCfg(currentUser); const set = (id, v) => { const e = document.getElementById(id); if (!e) return; if (e.type === 'checkbox') e.checked = !!v; else e.value = v; };
        set('aj-ativo', cfg.ativo); set('aj-compras', cfg.compras); set('aj-compras-hora', cfg.comprasHora); set('aj-so-nao-lancou', cfg.soSeNaoLancou);
        set('aj-cartoes', cfg.cartoes); set('aj-acordos', cfg.acordos); set('aj-cartoes-hora', cfg.cartoesHora); set('aj-dias-antes', cfg.diasAntes); set('aj-melhor', cfg.melhorDia); set('aj-bloqueio', cfg.bloqueio);
        document.getElementById('aj-permissao').innerText = textoPermissaoAvisos();
        const cSeg = pushCartoesSeguidos(cfg);
        document.getElementById('aj-lista-cartoes').innerHTML = (db.cartoes || []).filter(c => cartoesAtivosNomes().includes(c.nome || c)).map(c => { const n = c.nome || c; return `<label class="aj-linha"><span>${escHtml(n)}${cartaoSemConferir(c) ? ' <span style="color:var(--primary); font-size:0.7rem;">⚠️ conferir dias</span>' : ''}</span><input type="checkbox" class="aj-cartao" data-n="${encodeURIComponent(n)}" ${cSeg.includes(n) ? 'checked' : ''}></label>`; }).join('') || '<p class="helper">Nenhum cartão cadastrado.</p>';
    }
    function lerFormAjuste() {
        const g = id => document.getElementById(id);
        const hora = (id, padrao) => /^\d{2}:\d{2}$/.test(g(id).value) ? g(id).value : padrao;
        const marcados = cls => [...document.querySelectorAll(cls + ':checked')].map(e => decodeURIComponent(e.dataset.n));
        return { ativo: g('aj-ativo').checked, compras: g('aj-compras').checked, comprasHora: hora('aj-compras-hora', PUSH_PADRAO.comprasHora), soSeNaoLancou: g('aj-so-nao-lancou').checked,
            cartoes: g('aj-cartoes').checked, acordos: g('aj-acordos').checked, cartoesHora: hora('aj-cartoes-hora', PUSH_PADRAO.cartoesHora), diasAntes: Math.min(15, Math.max(0, parseInt(g('aj-dias-antes').value) || 0)), melhorDia: g('aj-melhor').checked,
            listaCartoes: marcados('.aj-cartao'), bloqueio: g('aj-bloqueio').value || PUSH_PADRAO.bloqueio };
    }
    function salvarAjuste() {
        const cfg = lerFormAjuste(); localStorage.setItem('gc_push_cfg_' + currentUser.id, JSON.stringify(cfg));
        toast('Ajuste salvo!');
        if (cfg.ativo && 'Notification' in window && Notification.permission === 'default') pedirPermissaoAvisos();
    }
    function testarAvisos() {
        const cfg = lerFormAjuste(); const r = pushCalcular(cfg, new Date(), { ignorarJaLancou: true });
        const secoes = [];
        if (r.compras) secoes.push({ titulo: 'Teste — Compras do dia', linhas: [r.compras], acao: 'lancar' });
        if (r.cartoes.length || r.acordos.length) secoes.push({ titulo: 'Teste — Cartões e acordos', linhas: r.cartoes.concat(r.acordos) });
        if (!secoes.length) secoes.push({ titulo: 'Teste', linhas: ['Nada para avisar hoje com estes ajustes.'] });
        mostrarAvisoApp(secoes);
    }

    /* ================= TELA DE BLOQUEIO (PIN rápido) ================= */
    let bloqPin = '', bloqErros = 0, bloqTimer = null;
    function bloqueado() { const el = document.getElementById('tela-bloqueio'); return !!el && el.style.display === 'flex'; }
    function limiteBloqueioMs() { const v = pushCfg(currentUser).bloqueio; if (v === 'nunca') return null; const m = parseFloat(v); return isNaN(m) ? 300000 : m * 60000; }
    function marcarUso() { if (currentUser) localStorage.setItem('gc_ultimo_uso_' + currentUser.id, String(Date.now())); }
    function precisaBloquear() {
        if (!currentUser) return false; const lim = limiteBloqueioMs(); if (lim === null) return false;
        const ult = parseInt(localStorage.getItem('gc_ultimo_uso_' + currentUser.id)); if (!ult) return false;
        return (Date.now() - ult) >= lim;
    }
    function desenharPontos() { document.querySelectorAll('#bloq-dots span').forEach((p, i) => p.classList.toggle('on', i < bloqPin.length)); }
    function mostrarBloqueio() {
        if (!currentUser) return; bloqPin = ''; desenharPontos();
        document.getElementById('bloq-nome').innerText = currentUser.nome; document.getElementById('bloq-msg').innerText = '';
        document.getElementById('tela-bloqueio').style.display = 'flex';
    }
    function esconderBloqueio() { const el = document.getElementById('tela-bloqueio'); if (el) el.style.display = 'none'; bloqPin = ''; bloqErros = 0; }
    function digitarPinBloqueio(d) {
        if (!bloqueado() || bloqPin.length >= 4) return; bloqPin += d; desenharPontos();
        if (bloqPin.length < 4) return;
        if (bloqPin === String(currentUser.pin)) { esconderBloqueio(); marcarUso(); pushVerificar(); return; }
        bloqErros++; const msg = document.getElementById('bloq-msg');
        if (bloqErros >= 5) { esconderBloqueio(); fazerLogout(); return; }
        msg.innerText = `PIN incorreto (${bloqErros}/5)`; const dots = document.getElementById('bloq-dots'); dots.classList.remove('pin-erro'); void dots.offsetWidth; dots.classList.add('pin-erro');
        bloqPin = ''; setTimeout(desenharPontos, 250);
    }
    function apagarPinBloqueio() { bloqPin = bloqPin.slice(0, -1); desenharPontos(); }
    // Bloqueia ao abrir (sessão restaurada) ou ao voltar depois do tempo escolhido; "último uso" é gravado enquanto o app está em uso
    function iniciarBloqueio(sessaoRestaurada) {
        if (bloqTimer) clearInterval(bloqTimer);
        bloqTimer = setInterval(() => { if (document.visibilityState === 'visible' && !bloqueado()) marcarUso(); }, 10000);
        if (sessaoRestaurada && precisaBloquear()) mostrarBloqueio(); else marcarUso();
    }
    document.addEventListener('visibilitychange', () => {
        if (!currentUser) return;
        if (document.visibilityState === 'hidden') { if (!bloqueado()) marcarUso(); }
        else if (precisaBloquear()) mostrarBloqueio();
    });
    window.addEventListener('pagehide', () => { if (currentUser && !bloqueado()) marcarUso(); });
    document.addEventListener('keydown', e => { if (!bloqueado()) return; if (/^\d$/.test(e.key)) digitarPinBloqueio(e.key); else if (e.key === 'Backspace') apagarPinBloqueio(); });

    function baixarExcelUsuario() {
        let csv = "DATA_REFERENCIA;TIPO;DESCRICAO;PESSOA;CARTAO;VALOR\n";
        obterDespesasPermitidas().forEach(d => csv += `${d.dataRef};DESPESA;${d.desc};${d.pessoa};${d.cartao};${getValorAjustadoEmprestimo(d).toFixed(2).replace('.',',')}\n`);
        obterPagamentosPermitidos().forEach(p => csv += `${p.dataRef || ''};RECEBIDO;Abatimento;${p.pessoa};-;${p.valor.toFixed(2).replace('.',',')}\n`);
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(["\uFEFF"+csv], { type: 'text/csv;charset=utf-8;' }));
        a.download = `Relatorio_${currentUser.nome.replace(/[^a-zA-Z0-9]/g, '')}_${new Date().toISOString().substring(0,10)}.csv`; a.click(); toast("Excel gerado!");
    }

    /* ================= ÁREA DE ADMINISTRAÇÃO ================= */
    async function carregarConfigAdmin() {
        const el = document.getElementById('admin-lista-usuarios'), st = document.getElementById('status-cadastro-central');
        if (urlNuvem() && navigator.onLine) {
            try {
                const l = await nuvemPost({ acao: 'admin_listar', admin: authAtual() });
                if (l && l.ok) {
                    el.innerHTML = l.usuarios.map(u => {
                        const eu = nomeNuvem(u.nome).toUpperCase() === nomeNuvem(currentUser.nome).toUpperCase();
                        const enc = encodeURIComponent(u.nome);
                        const stat = u.ativo ? '<span style="color:var(--success)">ATIVO</span>' : '<span style="color:var(--danger)">DESATIVADO</span>';
                        const btns = eu ? '' : `<div style="display:flex; gap:6px;"><button class="btn-small" onclick="adminRedefinirPin(decodeURIComponent('${enc}'))">PIN</button><button class="btn-small" style="color:${u.ativo ? 'var(--danger)' : 'var(--success)'};" onclick="adminToggleNuvem(decodeURIComponent('${enc}'), ${!u.ativo})">${u.ativo ? 'DESATIVAR' : 'ATIVAR'}</button></div>`;
                        return `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:5px 0; border-bottom:1px solid var(--border);"><div style="min-width:0;"><strong>${escHtml(u.nome)}</strong><br><span style="font-size:0.7rem; color:var(--text-light);">${u.role === 'admin' ? 'ADMINISTRADOR' : 'USUÁRIO'} | ${stat}${u.email ? ' | ' + escHtml(u.email) : ''}</span></div>${btns}</div>`;
                    }).join('') || '<p class="helper">Nenhum usuário no cadastro central.</p>';
                    if (st) st.textContent = '☁️ ' + l.usuarios.length + ' usuário(s) no cadastro central. Eles entram em qualquer celular com nome e PIN.';
                    return;
                }
            } catch (e) {}
        }
        // sem nuvem (ou sem resposta): usuários só deste aparelho
        let html = '';
        if(db.usuarios) {
            db.usuarios.forEach(u => {
                let stat = u.ativo ? '<span style="color:var(--success)">ATIVO</span>' : '<span style="color:var(--danger)">BLOQUEADO</span>';
                let b = u.ativo ? `<button class="btn-small" style="color:var(--danger);" onclick="adminToggleBloqueio('${u.id}')">BLOQUEAR</button>` : `<button class="btn-small" style="color:var(--success);" onclick="adminToggleBloqueio('${u.id}')">LIBERAR</button>`;
                html += `<div style="display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid var(--border);"><div><strong>${escHtml(u.nome)}</strong><br><span style="font-size:0.7rem; color:var(--text-light);">PIN: •••• | Perfil: ${u.role.toUpperCase()} | ${stat}</span></div>${u.role !== 'admin' ? b : ''}</div>`;
            });
        }
        el.innerHTML = html;
        if (st) st.textContent = urlNuvem() ? '⚠️ Não consegui consultar o cadastro central agora (sem internet, ou você ainda não está registrado nele). A lista abaixo é só deste aparelho.' : 'A nuvem não está configurada: os usuários ficam só neste aparelho.';
    }

    async function adminCriarUsuario() {
        let n = document.getElementById('adm-novo-user-nome').value.trim().toUpperCase(); let pin = document.getElementById('adm-novo-user-pin').value.trim(); let perfil = document.getElementById('adm-novo-user-perfil').value;
        if(!n || !/^\d{4}$/.test(pin)) return alert("Informe o nome do usuário e um PIN de 4 números.");
        if (urlNuvem()) { // com nuvem, o usuário nasce no cadastro central e entra em qualquer celular
            if (!navigator.onLine) return toast('Sem internet: não foi possível criar o usuário no cadastro central.', 'erro');
            let r; try { r = await nuvemPost({ acao: 'admin_salvar_usuario', admin: authAtual(), alvo: { usuario: nomeNuvem(n), h: hashLogin(n, pin), role: perfil, ativo: true } }); } catch (e) { return toast('Não consegui falar com a nuvem.', 'erro'); }
            if (!r || !r.ok) return toast(msgErroNuvem[r && r.erro] || ('Não foi possível: ' + (r && r.erro)), 'erro');
        }
        let userExistente = db.usuarios.find(u => u.nome === n);
        if(userExistente) { userExistente.pin = pin; userExistente.role = perfil; userExistente.ativo = true; toast("✅ PIN atualizado!"); }
        else { db.usuarios.push({ id: 'user_'+Date.now(), nome: n, pin: pin, role: perfil, ativo: true }); toast(urlNuvem() ? "✅ Usuário criado no cadastro central! Ele entra em qualquer celular com nome e PIN." : "✅ Usuário criado! Ele terá cartões, pessoas e lançamentos só dele."); }
        salvarDB(); carregarConfigAdmin();
        document.getElementById('adm-novo-user-nome').value = ''; document.getElementById('adm-novo-user-pin').value = '';
    }
    async function adminRedefinirPin(nome) {
        const pin = (prompt('Novo PIN (4 números) para ' + nome + ':') || '').trim(); if (!pin) return;
        if (!/^\d{4}$/.test(pin)) return toast('O PIN precisa ter 4 números.', 'erro');
        try { const r = await nuvemPost({ acao: 'admin_salvar_usuario', admin: authAtual(), alvo: { usuario: nomeNuvem(nome), h: hashLogin(nome, pin) } });
            if (!r || !r.ok) return toast(msgErroNuvem[r && r.erro] || ('Não foi possível: ' + (r && r.erro)), 'erro');
            const loc = db.usuarios.find(u => nomeNuvem(u.nome).toUpperCase() === nomeNuvem(nome).toUpperCase()); if (loc) { loc.pin = pin; gravarRoot(); }
            toast('✅ PIN de ' + nome + ' redefinido.');
        } catch (e) { toast('Não consegui falar com a nuvem.', 'erro'); }
    }
    async function adminToggleNuvem(nome, ativar) {
        try { const r = await nuvemPost({ acao: 'admin_salvar_usuario', admin: authAtual(), alvo: { usuario: nomeNuvem(nome), ativo: ativar } });
            if (!r || !r.ok) return toast(msgErroNuvem[r && r.erro] || ('Não foi possível: ' + (r && r.erro)), 'erro');
            const loc = db.usuarios.find(u => nomeNuvem(u.nome).toUpperCase() === nomeNuvem(nome).toUpperCase()); if (loc) { loc.ativo = ativar; gravarRoot(); }
            carregarConfigAdmin(); toast(ativar ? '✅ Usuário ativado.' : '✅ Usuário desativado.');
        } catch (e) { toast('Não consegui falar com a nuvem.', 'erro'); }
    }

    function adminToggleBloqueio(id) { if (id === currentUser.id) return toast('Você não pode bloquear o próprio acesso.', 'erro'); let u = db.usuarios.find(x => x.id === id); if(u) { u.ativo = !u.ativo; salvarDB(); carregarConfigAdmin(); sincronizarManual(true); } }

    /* ================= FERRAMENTAS EM MASSA DO ADMIN ================= */
    function renderizarListaParcelamentos() {
        const p = document.getElementById('parc-pessoa').value;
        let filtradas = [...db.despesas.filter(d => d.pessoa === p && (d.desc.match(/\(\d+\/\d+\)/) || d.isAssinatura || d.isEmprestimo)).map(d => ({...d, _tipo: 'desp'})), ...db.pagamentos.filter(pg => pg.pessoa === p && ((pg.desc||'').match(/\(\d+\/\d+\)/) || pg.isAssinatura)).map(pg => ({...pg, _tipo: 'pag'}))];
        let grupos = {}; filtradas.forEach(d => { let k = getGroupKey(d); if(!grupos[k]) grupos[k] = []; grupos[k].push(d); });
        let hj = new Date(); let mesAtualStr = hj.getFullYear() + '-' + String(hj.getMonth() + 1).padStart(2, '0');
        let html = '';
        for(let key in grupos) {
            let g = grupos[key]; g.sort((a,b) => (a.dataRef||'').localeCompare(b.dataRef||''));
            if((g[g.length - 1].dataRef || g[g.length - 1].data.substring(0,7)) < mesAtualStr) continue;
            let targetD = g.find(d => (d.dataRef || d.data.substring(0,7)) >= mesAtualStr) || g[g.length-1];
            let mainClick = `abrirEdicao(${targetD.id}, '${g[0]._tipo}')`;
            html += `<div class="check-item" style="display:flex; justify-content:space-between; align-items:center;">
                <div style="flex:1;" onclick="${mainClick}"><strong style="font-size:0.95rem; color:${g[0]._tipo === 'pag' ? 'var(--success)' : 'var(--text)'};">${g[0].isAssinatura ? g[0].desc : (g[0].desc||'').replace(/\(\d+\/\d+\)/, '').trim()}</strong><br><span style="font-size:0.75rem; color:var(--text-light)">${brl(g[0].valor)} /mês</span></div>
                <div style="background:var(--primary); color:#000; padding:4px 8px; border-radius:6px; font-weight:bold; cursor:pointer;" onclick="${mainClick}">${g[0].isAssinatura?'🔁':g.length+'x'}</div>
            </div>`;
        }
        document.getElementById('lista-parcelamentos-container').innerHTML = html || '<p style="color:var(--text-light); font-size:0.85rem; text-align:center;">Nenhum registro em andamento.</p>';
    }

    let transSelecionados = new Set();
    function renderizarListaTransferencia() {
        transSelecionados.clear(); const de = document.getElementById('transf-de').value;
        let html = ''; db.despesas.filter(d => d.pessoa === de).forEach(d => {
            html += `<div class="check-item" id="tr-item-${d.id}" onclick="toggleTransfSel(${d.id})"><span class="material-icons-outlined check-mark" style="color: transparent; border: 2px solid var(--text-light); border-radius: 6px; width: 18px; height: 18px; display:flex; align-items:center; justify-content:center;">check</span><div class="t-desc"><strong style="font-size:0.85rem;">${d.desc}</strong><span>${d.cartao || '💲 Acordo'} • Ref: ${formatarMesAno(d.dataRef)}</span></div><div class="t-val">${brl(getValorAjustadoEmprestimo(d))}</div></div>`;
        });
        document.getElementById('lista-transferencia-container').innerHTML = html || '<p style="color:var(--text-light); font-size:0.8rem;">Nenhuma dívida para transferir.</p>';
    }
    function toggleTransfSel(id) {
        const div = document.getElementById('tr-item-' + id); const icon = div.querySelector('.check-mark');
        if(transSelecionados.has(id)) { transSelecionados.delete(id); div.classList.remove('selected'); icon.style.cssText = 'color:transparent; border-color:var(--text-light); background:transparent;'; } 
        else { transSelecionados.add(id); div.classList.add('selected'); icon.style.cssText = 'color:var(--bg); border-color:var(--primary); background:var(--primary);'; }
    }
    function executarTransferenciaInterativa() {
        const para = document.getElementById('transf-para').value; const de = document.getElementById('transf-de').value;
        if(de === para) return alert("Pessoas iguais."); if(transSelecionados.size === 0) return alert("Marque as contas.");
        if(!confirm(`Mover as parcelas de ${de} para ${para}?`)) return;
        let idsArray = Array.from(transSelecionados); db.despesas.forEach(d => { if(idsArray.includes(d.id)) d.pessoa = para; });
        salvarDB(); alert('Repasse Concluído!'); renderizarListaTransferencia(); atualizarTelaAtual(); sincronizarManual(true);
    }

    function preencherListasCorrecao() {
        let p = [...new Set(db.pessoas.concat(db.despesas.map(d=>d.pessoa)))].filter(Boolean).sort();
        let c = [...new Set(db.cartoes.map(c=>c.nome||c).concat(db.despesas.map(d=>d.cartao)))].filter(Boolean).sort();
        let t = [...new Set(p.concat(c))].sort();

        document.getElementById('corr-orig-pessoa').innerHTML = `<option value="TODOS">[QUALQUER PESSOA]</option>` + p.map(v => `<option value="${v}">${v}</option>`).join('');
        document.getElementById('corr-orig-cartao').innerHTML = `<option value="TODOS">[QUALQUER CARTÃO]</option>` + c.map(v => `<option value="${v}">${v}</option>`).join('');
        
        document.getElementById('corr-dest-pessoa').innerHTML = `<option value="">[NÃO MUDAR A PESSOA]</option>` + t.map(v => `<option value="${v}">${v}</option>`).join('');
        document.getElementById('corr-dest-cartao').innerHTML = `<option value="">[NÃO MUDAR O CARTÃO]</option>` + t.map(v => `<option value="${v}">${v}</option>`).join('');
    }

    function executarCorrecaoLadoALado() {
        let pO = document.getElementById('corr-orig-pessoa').value; let cO = document.getElementById('corr-orig-cartao').value;
        let pD = document.getElementById('corr-dest-pessoa').value; let cD = document.getElementById('corr-dest-cartao').value;

        if (pO === "TODOS" && cO === "TODOS") return alert("Escolha uma origem no LADO 1.");
        if (pD === "" && cD === "") return alert("Escolha o destino no LADO 2.");

        let count = 0;
        db.despesas.forEach(d => {
            if ((pO === "TODOS" || d.pessoa === pO) && (cO === "TODOS" || d.cartao === cO)) {
                if (pD !== "") d.pessoa = pD; if (cD !== "" && d.cartao) d.cartao = cD; count++;
            }
        });
        if (pO !== "TODOS" && cO === "TODOS" && pD !== "") db.pagamentos.forEach(pg => { if(pg.pessoa === pO) pg.pessoa = pD; });
        if (count === 0) return alert("Nenhum lançamento encontrado.");

        salvarDB(); carregarSelectsGerais(); atualizarTelaAtual(); sincronizarManual(true); alert(`${count} itens corrigidos.`);
    }

    function adminZerarTudo() {
        if(prompt("Para apagar TUDO (incluindo usuários), digite:\n\nZERAR BASE COMPLETA") === "ZERAR BASE COMPLETA") { exportarBackupGeral(); // baixa uma cópia antes de apagar
            ROOT = { versao: 'v4', usuarios: [{ id: 'admin_master', nome: 'NETO', pin: '0000', role: 'admin', ativo: true }], dados: {} }; db = vincularDataset(normalizarDataset(novoDataset()));
            salvarDB(); alert("Resetado. Você será desconectado."); fazerLogout();
        }
    }

    /* ================= MEU PIN, E-MAIL E "ESQUECI MEU PIN" ================= */
    function mascararEmail(e) { const [a, d] = String(e).split('@'); return (a || '?').charAt(0) + '***@' + (d || ''); }
    function carregarPerfilForm() { const el = document.getElementById('pf-email'); if (el && currentUser) el.value = currentUser.email || ''; }
    async function trocarMeuPin() {
        const g = id => document.getElementById(id).value.trim(); const atual = g('pf-pin-atual'), novo = g('pf-pin-novo'), conf = g('pf-pin-conf');
        if (atual !== String(currentUser.pin)) return toast('PIN atual incorreto.', 'erro');
        if (!/^\d{4}$/.test(novo)) return toast('O novo PIN precisa ter 4 números.', 'erro');
        if (novo !== conf) return toast('Os dois PINs novos não são iguais.', 'erro');
        if (novo === atual) return toast('O novo PIN é igual ao atual.', 'erro');
        if (urlNuvem()) { // o PIN vale em todos os aparelhos: troca primeiro no cadastro central
            if (!navigator.onLine) return toast('Sem internet: para trocar o PIN é preciso falar com a nuvem.', 'erro');
            let r; try { r = await nuvemPost({ acao: 'trocar_pin', usuario: nomeNuvem(currentUser.nome), h: hashLogin(currentUser.nome, atual), hNovo: hashLogin(currentUser.nome, novo) }); } catch (e) { return toast('Não consegui falar com a nuvem.', 'erro'); }
            if (!r || !r.ok) return toast(r && r.erro === 'credenciais' ? 'O PIN atual não confere com o cadastro central (ou você ainda não foi registrado: fale com o administrador).' : (msgErroNuvem[r && r.erro] || ('Não foi possível: ' + (r && r.erro))), 'erro');
        }
        currentUser.pin = novo; delete currentUser.pinTemp; delete currentUser.pinTempAte; salvarDB();
        ['pf-pin-atual', 'pf-pin-novo', 'pf-pin-conf'].forEach(id => document.getElementById(id).value = ''); toast('✅ PIN trocado!');
    }
    async function salvarMeuEmail() {
        const e = document.getElementById('pf-email').value.trim().toLowerCase();
        if (e && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return toast('E-mail inválido.', 'erro');
        if (e) currentUser.email = e; else delete currentUser.email;
        salvarDB();
        if (!urlNuvem()) return toast(e ? 'E-mail salvo. A recuperação por e-mail precisa da nuvem configurada pelo administrador.' : 'E-mail removido.');
        try { const r = await nuvemPost({ ...authAtual(), acao: 'salvar_email', email: e }); sincronizarManual(true);
            toast(r && r.ok ? (e ? 'E-mail salvo no cadastro central!' : 'E-mail removido.') : 'E-mail salvo só neste aparelho (' + ((r && r.erro) || 'a nuvem não respondeu') + ').', r && r.ok ? 'ok' : 'erro');
        } catch (err) { toast('E-mail salvo só neste aparelho (sem conexão com a nuvem).', 'erro'); }
    }
    // O novo PIN é gerado aqui e enviado pelo script do Google SÓ para o e-mail cadastrado do usuário; vale por 1 hora
    async function esqueciPin() {
        const nome = document.getElementById('login-nome').value.trim().toUpperCase();
        if (!nome) return toast('Digite o seu nome no campo acima e toque em "Esqueci meu PIN".', 'erro');
        if (!urlNuvem()) return alert('Sem a nuvem do app não dá para recuperar o PIN por e-mail.\n\nPeça ao administrador para redefinir o seu PIN em Ajuste > Administração.');
        if (!navigator.onLine) return toast('Sem internet.', 'erro');
        if (!confirm('Enviar um NOVO PIN para o e-mail cadastrado de ' + nome + '?')) return;
        const novo = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
        try {
            const j = await nuvemPost({ acao: 'recuperar_pin', usuario: nomeNuvem(nome), pin: novo });
            if (j && j.ok) {
                const u = ROOT.usuarios.find(x => x.nome === nome && x.ativo !== false); if (u) { u.pinTemp = novo; u.pinTempAte = Date.now() + 3600000; gravarRoot(); }
                alert('Pronto! Enviamos o novo PIN para ' + (j.email || 'o seu e-mail') + '. Ele vale por 1 hora; depois de entrar, troque-o em Ajuste > Meu PIN e e-mail.');
            } else toast('Não foi possível: ' + ((j && j.erro) || 'o e-mail não foi enviado') + '.', 'erro');
        } catch (e) { toast('Não consegui falar com a nuvem.', 'erro'); }
    }

    /* ================= VERSÕES DOS DADOS (pontos de restauração) ================= */
    const SNAP_MAX = 15;
    let snapMigrado = null;
    function snapMigrarAntigo() { // copia os pontos de restauração do banco antigo (controlcard_versoes) para o novo (gestcard_versoes), uma vez
        if (snapMigrado) return snapMigrado;
        snapMigrado = new Promise(fim => {
            try {
                if (!window.indexedDB || localStorage.getItem('gc_snap_migrado') === '1') return fim();
                const feito = () => { try { localStorage.setItem('gc_snap_migrado', '1'); } catch (e) {} fim(); };
                const rq = indexedDB.open('controlcard_versoes'); let criou = false;
                rq.onupgradeneeded = () => { criou = true; }; rq.onerror = () => fim();
                rq.onsuccess = () => { const velho = rq.result;
                    if (criou || !velho.objectStoreNames.contains('dados') || !velho.objectStoreNames.contains('meta')) { velho.close(); indexedDB.deleteDatabase('controlcard_versoes'); return feito(); }
                    const t = velho.transaction(['dados', 'meta'], 'readonly'), rd = t.objectStore('dados').getAll(), rm = t.objectStore('meta').getAll();
                    t.onerror = () => { velho.close(); fim(); };
                    t.oncomplete = () => { velho.close(); const rn = indexedDB.open('gestcard_versoes', 1);
                        rn.onupgradeneeded = () => { const d = rn.result; d.createObjectStore('dados', { keyPath: 'id', autoIncrement: true }); d.createObjectStore('meta', { keyPath: 'id' }).createIndex('user', 'userId'); };
                        rn.onerror = () => fim();
                        rn.onsuccess = () => { const nd = rn.result, tx = nd.transaction(['dados', 'meta'], 'readwrite'); rd.result.forEach(x => tx.objectStore('dados').put(x)); rm.result.forEach(x => tx.objectStore('meta').put(x));
                            tx.oncomplete = () => { nd.close(); indexedDB.deleteDatabase('controlcard_versoes'); feito(); }; tx.onerror = () => { nd.close(); fim(); }; }; };
                };
            } catch (e) { fim(); }
        });
        return snapMigrado;
    }
    async function snapAbrir() {
        await snapMigrarAntigo();
        return new Promise((ok, falha) => {
            if (!window.indexedDB) return falha(new Error('sem IndexedDB'));
            const r = indexedDB.open('gestcard_versoes', 1);
            r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('dados', { keyPath: 'id', autoIncrement: true }); d.createObjectStore('meta', { keyPath: 'id' }).createIndex('user', 'userId'); };
            r.onsuccess = () => ok(r.result); r.onerror = () => falha(r.error);
        });
    }
    const snapReq = rq => new Promise((ok, falha) => { rq.onsuccess = () => ok(rq.result); rq.onerror = () => falha(rq.error); });
    function fmtSnap(ts) { const d = new Date(ts); return `${pushPad(d.getDate())}/${pushPad(d.getMonth() + 1)} ${pushPad(d.getHours())}:${pushPad(d.getMinutes())}`; }
    async function criarSnapshot(motivo) {
        if (!currentUser) return false;
        const uid = currentUser.id; const dados = JSON.stringify(db); // captura o estado AGORA, antes de qualquer troca
        const meta = { userId: uid, ts: Date.now(), motivo, qtdDesp: db.despesas.length, qtdPag: db.pagamentos.length };
        try {
            const bd = await snapAbrir(); const tx = bd.transaction(['dados', 'meta'], 'readwrite');
            const fim = new Promise((ok, falha) => { tx.oncomplete = ok; tx.onerror = () => falha(tx.error); tx.onabort = () => falha(tx.error); });
            meta.id = await snapReq(tx.objectStore('dados').add({ dados })); tx.objectStore('meta').add(meta);
            const ids = await snapReq(tx.objectStore('meta').index('user').getAllKeys(uid)); // da mais antiga para a mais nova
            ids.slice(0, Math.max(0, ids.length - SNAP_MAX)).forEach(k => { tx.objectStore('dados').delete(k); tx.objectStore('meta').delete(k); });
            await fim; bd.close();
            try { localStorage.setItem('gc_snap_ts_' + uid, String(meta.ts)); localStorage.setItem('gc_snap_sig_' + uid, String(dados.length)); } catch (e) { /* o snapshot no IndexedDB continua válido */ }
            return true;
        } catch (e) { return false; }
    }
    function snapshotDiario() { // 1 por dia, só se os dados mudaram desde o último ponto
        if (!currentUser) return; const uid = currentUser.id, hoje = pushHoje(new Date());
        if (localStorage.getItem('gc_snap_dia_' + uid) === hoje) return; localStorage.setItem('gc_snap_dia_' + uid, hoje);
        if (localStorage.getItem('gc_snap_sig_' + uid) === String(JSON.stringify(db).length)) return; criarSnapshot('Diário');
    }
    function snapshotPorTempo() { // a cada 1 hora de uso com alterações
        if (!currentUser) return; const ult = parseInt(localStorage.getItem('gc_snap_ts_' + currentUser.id)) || 0;
        if (Date.now() - ult >= 3600000) criarSnapshot('Automático (1 h)');
    }
    async function listarSnapshots() { const bd = await snapAbrir(); const l = await snapReq(bd.transaction('meta').objectStore('meta').index('user').getAll(currentUser.id)); bd.close(); return l.sort((a, b) => b.ts - a.ts); }
    async function carregarSnapshotsLista() {
        const el = document.getElementById('lista-snapshots'); if (!el || !currentUser) return;
        try {
            const l = await listarSnapshots();
            el.innerHTML = l.length ? l.map(s => `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:5px 0; border-bottom:1px solid var(--border);"><div><strong>${fmtSnap(s.ts)}</strong><div style="font-size:0.7rem; color:var(--text-light);">${escHtml(s.motivo)} • ${s.qtdDesp} despesas • ${s.qtdPag} recebimentos</div></div><button class="btn-small" style="color:var(--primary);" onclick="restaurarSnapshot(${s.id})">RESTAURAR</button></div>`).join('') : '<p class="helper">Ainda não há pontos de restauração.</p>';
        } catch (e) { el.innerHTML = '<p class="helper">Este navegador não permite guardar versões dos dados.</p>'; }
    }
    async function criarPontoManual() { const ok = await criarSnapshot('Manual'); toast(ok ? 'Ponto de restauração criado!' : 'Não foi possível criar o ponto.', ok ? 'ok' : 'erro'); carregarSnapshotsLista(); }
    async function restaurarSnapshot(id) {
        try {
            const bd = await snapAbrir(); const meta = await snapReq(bd.transaction('meta').objectStore('meta').get(id)); const reg = await snapReq(bd.transaction('dados').objectStore('dados').get(id)); bd.close();
            if (!reg || !meta || meta.userId !== currentUser.id) return toast('Ponto de restauração não encontrado.', 'erro');
            if (!confirm(`Voltar os seus dados para ${fmtSnap(meta.ts)} (${meta.qtdDesp} despesas, ${meta.qtdPag} recebimentos)?\n\nO estado atual será guardado antes como um novo ponto de restauração.`)) return;
            await criarSnapshot('Antes de restaurar ponto');
            trocarDataset(JSON.parse(reg.dados)); sanearDataset(db); salvarDB(); carregarSelectsGerais(); atualizarTelaAtual(); carregarSnapshotsLista(); localStorage.setItem(chForcar(), '1'); sincronizarManual(true);
            toast('✅ Dados restaurados para ' + fmtSnap(meta.ts));
        } catch (e) { toast('Não foi possível restaurar.', 'erro'); }
    }

    /* ================= GESTCARD 3.0 TURBO — CENTRAL DE INTELIGÊNCIA =================
       Módulo aditivo e somente leitura. Não cria campos, IDs nem grava no banco v4. */
    const gc30BRL = v => brl(Number(v)||0);
    function gc30MesKey(d){ const x=String(d||''); return /^\d{4}-\d{2}/.test(x) ? x.substring(0,7) : ''; }
    function gc30AddMes(key,n){ const [y,m]=key.split('-').map(Number); const d=new Date(y,m-1+n,1); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }
    function gc30Label(key){ const [y,m]=key.split('-').map(Number); return ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'][m-1]+'/'+String(y).slice(-2); }
    function gc30ValorDesp(d){ try { return Number(typeof getValorAjustadoEmprestimo==='function' ? getValorAjustadoEmprestimo(d) : d.valor)||0; } catch(e){ return Number(d.valor)||0; } }
    function gc30RenderAnalises(){
        if(!currentUser || !db) return;
        const meses=Number(document.getElementById('gc30-periodo')?.value||6), hoje=new Date(), atual=hoje.getFullYear()+'-'+String(hoje.getMonth()+1).padStart(2,'0');
        const despesas=Array.isArray(db.despesas)?db.despesas:[], pagamentos=Array.isArray(db.pagamentos)?db.pagamentos:[];
        const inicio=meses?gc30AddMes(atual,-meses+1):null;
        const ds=despesas.filter(d=>{const k=gc30MesKey(d.dataRef||d.dataCompra);return k&&(!inicio||k>=inicio)&&k<=atual;});
        const ps=pagamentos.filter(p=>{const k=gc30MesKey(p.dataRef||p.data);return k&&(!inicio||k>=inicio)&&k<=atual;});
        const totalD=ds.reduce((a,d)=>a+gc30ValorDesp(d),0), totalP=ps.reduce((a,p)=>a+(Number(p.valor)||0),0);
        const geralD=despesas.reduce((a,d)=>a+gc30ValorDesp(d),0), geralP=pagamentos.reduce((a,p)=>a+(Number(p.valor)||0),0), aberto=geralD-geralP;
        const put=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
        put('gc30-lancado',gc30BRL(totalD)); put('gc30-recebido',gc30BRL(totalP)); put('gc30-aberto',gc30BRL(aberto)); put('gc30-indice',(totalD>0?Math.min(999,totalP/totalD*100):0).toFixed(1).replace('.',',')+'%');
        put('gc30-lancado-sub',ds.length+' lançamento(s)'); put('gc30-recebido-sub',ps.length+' recebimento(s)'); put('gc30-indice-sub',totalP>totalD?'Recebimentos incluem saldo anterior':'Recebido ÷ lançado no período');
        const chaves=[]; if(meses){for(let i=meses-1;i>=0;i--)chaves.push(gc30AddMes(atual,-i));}else{const all=[...despesas.map(d=>gc30MesKey(d.dataRef||d.dataCompra)),...pagamentos.map(p=>gc30MesKey(p.dataRef||p.data))].filter(Boolean).sort();const first=all[0]||atual;let k=first;while(k<=atual&&chaves.length<24){chaves.push(k);k=gc30AddMes(k,1);}}
        const serie=chaves.map(k=>({k,d:ds.filter(x=>gc30MesKey(x.dataRef||x.dataCompra)===k).reduce((a,x)=>a+gc30ValorDesp(x),0),p:ps.filter(x=>gc30MesKey(x.dataRef||x.data)===k).reduce((a,x)=>a+(Number(x.valor)||0),0)}));
        const max=Math.max(1,...serie.flatMap(x=>[x.d,x.p]));
        const bars=serie.map(x=>`<div class="gc30-month"><div class="gc30-columns"><i class="gc30-bar" style="height:${Math.max(2,x.d/max*100)}%" title="Lançado ${gc30BRL(x.d)}"></i><i class="gc30-bar receb" style="height:${Math.max(2,x.p/max*100)}%" title="Recebido ${gc30BRL(x.p)}"></i></div><b>${gc30Label(x.k)}</b><small>${gc30BRL(x.d)}</small></div>`).join('');
        document.getElementById('gc30-evolucao').innerHTML=bars||'<div class="gc30-empty">Ainda não há movimento no período.</div>';
        const rank=(arr,id)=>{const el=document.getElementById(id);const maxv=Math.max(1,...arr.map(x=>x.v));el.innerHTML=arr.length?arr.slice(0,6).map(x=>`<div class="gc30-rank-row"><span class="gc30-rank-name" title="${escHtml(x.n)}">${escHtml(x.n)}</span><b class="gc30-rank-value">${gc30BRL(x.v)}</b><div class="gc30-track"><i style="width:${Math.max(2,x.v/maxv*100)}%"></i></div></div>`).join(''):'<div class="gc30-empty">Sem dados para classificar.</div>';};
        const cats={};ds.forEach(d=>{const n=String(d.categoria||'Sem categoria');cats[n]=(cats[n]||0)+gc30ValorDesp(d);});rank(Object.entries(cats).map(([n,v])=>({n,v})).sort((a,b)=>b.v-a.v),'gc30-categorias');
        const people={};ds.forEach(d=>{const n=String(d.pessoa||'Sem pessoa');people[n]=(people[n]||0)+gc30ValorDesp(d);});rank(Object.entries(people).map(([n,v])=>({n,v})).sort((a,b)=>b.v-a.v),'gc30-pessoas');
        const insights=[];const topCat=Object.entries(cats).sort((a,b)=>b[1]-a[1])[0],topPessoa=Object.entries(people).sort((a,b)=>b[1]-a[1])[0];
        if(totalD>0)insights.push(['insights','Os lançamentos somaram '+gc30BRL(totalD)+' no período, com '+gc30BRL(totalP)+' em recebimentos.']);
        if(topCat)insights.push(['category','A categoria de maior concentração é '+topCat[0]+', representando '+(topCat[1]/totalD*100).toFixed(1).replace('.',',')+'% dos lançamentos.']);
        if(topPessoa)insights.push(['person',topPessoa[0]+' concentra o maior volume lançado: '+gc30BRL(topPessoa[1])+'.']);
        if(aberto>0.01)insights.push(['warning','A carteira ainda apresenta saldo líquido em aberto de '+gc30BRL(aberto)+'. Confira os casos individuais na Visão Geral.']);
        if(totalD>0&&totalP/totalD<.5)insights.push(['priority','O recebimento do período está abaixo de 50% do valor lançado. Vale revisar pendências e combinar datas de pagamento.']);
        if(!insights.length)insights.push(['info','Cadastre lançamentos e recebimentos para liberar as leituras e comparações.']);
        document.getElementById('gc30-insights-list').innerHTML=insights.map(([ic,t])=>`<div class="gc30-insight"><span class="material-icons-outlined">${ic==='warning'?'priority_high':ic==='category'?'pie_chart':ic==='person'?'person':'lightbulb'}</span><span>${escHtml(t)}</span></div>`).join('');
    }

    /* ================= ATUALIZAÇÃO AUTOMÁTICA DO APP ================= */
    let telaAtualId = 'dashboard', recargaPendente = false, ultimoInfoVersao = null, ultimaChecagemMs = 0;
    const TITULOS_TELA = { dashboard: 'Visão Geral', analises: 'Central de Inteligência', graficos: 'Gráficos', calendario: 'Calendário', extrato: 'Extrato', config: 'Ajuste' };
    function restaurarTelaDepoisDeAtualizar() {
        let t = null; try { t = sessionStorage.getItem('gc_tela_retorno'); sessionStorage.removeItem('gc_tela_retorno'); } catch (e) {}
        const id = TITULOS_TELA[t] ? t : 'dashboard'; mudarTela(id, TITULOS_TELA[id]);
    }
    function versaoMaior(a, b) { const x = String(a).split('.').map(n => parseInt(n) || 0), y = String(b).split('.').map(n => parseInt(n) || 0); for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; }
    function podeRecarregarAgora() { if (document.querySelector('.modal.open')) return false; const a = document.activeElement; return !(a && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName)); }
    // Recarrega com um esmaecer rápido, volta para a mesma tela e só faz isso quando não há nada sendo digitado
    function recarregarSuave() {
        recargaPendente = true; if (!podeRecarregarAgora()) return; recargaPendente = false;
        try { sessionStorage.setItem('gc_tela_retorno', telaAtualId); } catch (e) {}
        document.body.style.transition = 'opacity .25s'; document.body.style.opacity = '0';
        setTimeout(() => location.reload(), 280);
    }
    async function verificarAtualizacao(manual) {
        if (!navigator.onLine) { if (manual) toast('Sem internet.', 'erro'); return; }
        try {
            const r = await fetch('./version.json?t=' + Date.now(), { cache: 'no-store', credentials: 'same-origin' });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const v = await r.json();
            const versaoRemota = v && typeof v.versao === 'string' ? v.versao.trim() : '';
            if (!/^\d+(\.\d+)*$/.test(versaoRemota)) throw new Error('version.json inválido');

            ultimaChecagemMs = Date.now();
            localStorage.setItem('gc_ultima_verificacao', String(ultimaChecagemMs));
            ultimoInfoVersao = v;
            atualizarCardVersao();
            if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
                navigator.serviceWorker.getRegistration().then(reg => reg && reg.update()).catch(() => {});
            }

            if (versaoMaior(versaoRemota, APP_VERSION)) {
                let tentativa = '';
                try { tentativa = sessionStorage.getItem('gc_upd_tentou') || ''; } catch (e) {}
                if (tentativa === versaoRemota) {
                    if (manual) toast(`O servidor anuncia v${versaoRemota}, mas este endereço ainda entrega v${APP_VERSION}. Confira a publicação do index.html.`, 'erro');
                    return;
                }
                try { sessionStorage.setItem('gc_upd_tentou', versaoRemota); } catch (e) {}
                recarregarSuave();
                return;
            }

            // Remove a trava da tentativa assim que a versão instalada alcança a publicada.
            try { sessionStorage.removeItem('gc_upd_tentou'); } catch (e) {}
            if (versaoMaior(APP_VERSION, versaoRemota)) {
                if (manual) toast(`Atenção: o aplicativo está na v${APP_VERSION}, mas o version.json publicado informa v${versaoRemota}. Publique os três arquivos da mesma versão na mesma pasta.`, 'erro');
                return;
            }
            if (manual) toast('Versão instalada e versão publicada conferem: v' + APP_VERSION + '.');
        } catch (e) {
            if (manual) toast('Não consegui confirmar a versão. Verifique se version.json está publicado junto do index.html.', 'erro');
        }
    }
    function atualizarCardVersao() {
        const g = id => document.getElementById(id); if (!g('ver-instalada')) return;
        g('ver-instalada').textContent = 'v' + APP_VERSION;
        const ult = parseInt(localStorage.getItem('gc_ultima_verificacao')); g('ver-ultima').textContent = ult ? fmtSnap(ult) : '—';
        const v = ultimoInfoVersao; g('ver-notas').innerHTML = v && Array.isArray(v.notas) && v.notas.length ? '<strong>Novidades da v' + escHtml(v.versao) + ':</strong><br>' + v.notas.map(n => '• ' + escHtml(n)).join('<br>') : '';
    }
    document.getElementById('v-badge').textContent = 'v' + APP_VERSION;
    window.addEventListener('load', () => { setTimeout(() => verificarAtualizacao(), 2500); setInterval(() => { if (document.visibilityState === 'visible') verificarAtualizacao(); }, 600000); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') return; if (recargaPendente) recarregarSuave(); else if (Date.now() - ultimaChecagemMs > 60000) verificarAtualizacao(); });

    /* ================= ACORDOS: juros, quitar pelo recebimento, exemplo na tela ================= */
    let empRefManual = false; // se você escolheu o mês do 1º vencimento à mão, ele não muda mais sozinho
    function empDataMudou() { const g = id => document.getElementById(id); if (!empRefManual && g('emp-data').value) g('emp-data-ref').value = g('emp-data').value.substring(0, 7); atualizarExemploJuros(); }
    function atualizarExemploJuros() {
        const g = id => document.getElementById(id), el = g('emp-juros-exemplo'); if (!el) return;
        const tolN = Math.max(0, parseInt(g('emp-juros-dias').value) || 0), ciclo = parseInt(g('emp-juros-ciclo').value) || 0, v = parseFloat(g('emp-juros-valor').value) || 0, tipo = g('emp-juros-tipo').value;
        if (!v || !ciclo) { el.textContent = 'Informe o acréscimo para ver como o valor vai crescer.'; return; }
        const u = tipo === 'val' ? brl(v) : v + '% do valor da parcela', dt = g('emp-data').value, ref = g('emp-data-ref').value, vp = parseFloat(g('emp-val-parc').value) || 0;
        let txt = `Sem juros durante ${tolN} dia(s)${tolN > 0 && tolN % 30 === 0 ? ' (' + (tolN / 30) + ' mês)' : ''} a partir do vencimento; depois, a cada ${ciclo} dias soma ${u}.`;
        if (dt && ref) { const fake = { isEmprestimo: true, valor: vp, dataRef: ref, dataCompra: dt, jurosRegra: { tolerancia: tolN, ciclo, tipo, valor: v } }, j = jurosEmprestimo(fake);
            txt += ` Vencimento da 1ª parcela: ${fmtDMA(j.venc)}. Juros a partir de ${fmtDMA(j.inicio)}; 1º acréscimo em ${fmtDMA(new Date(j.inicio.getFullYear(), j.inicio.getMonth(), j.inicio.getDate() + ciclo))}.`
                + (vp ? ` Hoje: ${j.ciclos} período(s) = ${brl(j.acc)} → ${brl(vp + j.acc)}.` : ''); }
        el.textContent = txt;
    }
    // Recebimento que quita um acordo: escolhe o acordo em aberto da pessoa, o valor vem pronto (com os juros até a data) e o acordo é marcado como pago
    function listarAcordosDaPessoa() {
        const p = document.getElementById('pag-pessoa').value, box = document.getElementById('pag-acordo-box'), sel = document.getElementById('pag-acordo'); if (!box || !sel) return;
        const abertos = (db.despesas || []).filter(d => d.isEmprestimo && !d.pagoEm && d.pessoa === p).sort(porDataVirtual);
        if (!abertos.length) { box.style.display = 'none'; sel.innerHTML = ''; return; }
        sel.innerHTML = '<option value="">NÃO — recebimento comum</option>' + abertos.map(d => { const ref = d.dataRefOrig || d.dataRef, dia = parseInt(String(d.dataCompra || '').split('-')[2]) || 10;
            return `<option value="${d.id}">${escHtml(String(d.desc || '').replace(/\s*\(\d+\/\d+\)\s*$/, ''))} — vence ${fmtDM(dataNoMes(ref, dia))} — ${brl(getValorAjustadoEmprestimo(d))}</option>`; }).join('');
        box.style.display = 'block';
    }
    function escolherAcordoQuitar() {
        const g = id => document.getElementById(id), id = parseInt(g('pag-acordo').value); if (!id) return; const d = db.despesas.find(x => x.id === id); if (!d) return;
        const data = g('pag-data').value || getLocalToday(), v = Math.round(getValorAjustadoEmprestimo(Object.assign({}, d, { pagoEm: data })) * 100) / 100;
        g('pag-valor').value = v.toFixed(2); if (!g('pag-desc').value.trim()) g('pag-desc').value = 'Acordo pago: ' + String(d.desc || '').replace(/\s*\(\d+\/\d+\)\s*$/, ''); g('pag-tipo').value = '1'; mudarTipoLancamentoGlobal(g('pag-tipo'), 'box-parcelas-pag');
    }

    /* ================= TELA DE RECEBIDOS (no Extrato) ================= */
    let extratoModo = 'tudo';
    function mudarModoExtrato(m) {
        extratoModo = m; ['tudo', 'compras', 'receb'].forEach(x => { const b = document.getElementById('ext-modo-' + x); if (b) b.classList.toggle('active', x === m); });
        const barra = document.getElementById('extrato-barra-sel'); if (barra) barra.style.display = m === 'receb' ? 'none' : 'flex'; const chips = document.getElementById('ext-cartoes-chips'); if (chips) chips.style.display = m === 'receb' ? 'none' : ''; renderizarExtrato();
    }
    function abrirRecebidos() { // atalho da Visão: leva o mesmo período para o Extrato, só com os recebimentos
        const g = id => document.getElementById(id); g('extrato-filtro-global').value = g('dash-filtro-global').value; g('extrato-dt-ini').value = g('dash-dt-ini').value; g('extrato-dt-fim').value = g('dash-dt-fim').value;
        g('extrato-custom-dates').style.display = g('extrato-filtro-global').value === 'PERSONALIZADO' ? 'grid' : 'none'; g('extrato-pessoa').value = 'TODOS'; extratoModo = 'receb'; mudarTela('extrato', 'Extrato'); mudarModoExtrato('receb');
    }
    function renderizarRecebidos(lista) {
        const porPessoa = {}; lista.forEach(x => (porPessoa[x.pessoa] = porPessoa[x.pessoa] || []).push(x));
        const grupos = Object.keys(porPessoa).map(p => ({ p, itens: porPessoa[p].sort((a, b) => String(b.data || '').localeCompare(String(a.data || '')) || b.id - a.id), total: porPessoa[p].reduce((t, x) => t + x.valor, 0) })).sort((a, b) => b.total - a.total);
        const total = lista.reduce((t, x) => t + x.valor, 0);
        let html = `<div style="display:flex; justify-content:space-between; align-items:center; border:1px solid var(--border); background:var(--surface); border-radius:10px; padding:10px 12px; margin-bottom:10px;"><div><strong style="font-size:0.75rem; color:var(--primary); text-transform:uppercase;">💰 Recebido no período</strong><span style="display:block; font-size:0.7rem; color:var(--text-light); margin-top:2px;">${lista.length} recebimento(s) de ${grupos.length} pessoa(s)</span></div><strong style="font-size:1.15rem; color:var(--success);">${brl(total)}</strong></div>`;
        html += grupos.map(g => `<div class="ext-grupo"><div class="avatar">${getIniciais(g.p)}</div><span class="ext-grupo-nome">${escHtml(g.p)}</span><span style="color:var(--success);">${brl(g.total)}</span></div>` + g.itens.map(x => { const i = formatarInfoItem(x, true);
            return `<div class="check-item" onclick="abrirEdicao(${x.id}, 'pag')"><div class="t-desc"><strong>${i.descLimp} ${i.compIcon}</strong><span>💰 ${i.textData} • Ref: ${formatarMesAno(x.dataRef || String(x.data || '').substring(0, 7))}${x.acordoPagoId ? ' • quitou um acordo' : ''}</span></div><div class="t-val" style="color:var(--success);">+ ${brl(x.valor)}</div></div>`; }).join('')).join('');
        document.getElementById('lista-transacoes-container').innerHTML = lista.length ? html : '<p style="color:var(--text-light); text-align:center; padding-top:20px;">Nenhum recebimento no período.</p>';
    }

    /* ================= VIRADA DO CARTÃO e FATURAS ================= */
    function dadosCartao(nome) { const c = (db.cartoes || []).find(x => (x.nome || x) === nome); return c && typeof c === 'object' ? c : null; }
    function mesMais(ym, n) { let [a, m] = ym.split('-').map(Number); m += n; while (m > 12) { m -= 12; a++; } while (m < 1) { m += 12; a--; } return `${a}-${pushPad(m)}`; }
    function dataNoMes(ym, dia) { const [a, m] = ym.split('-').map(Number); return new Date(a, m - 1, Math.min(dia, new Date(a, m, 0).getDate())); }
    const fmtDM = d => `${pushPad(d.getDate())}/${pushPad(d.getMonth() + 1)}`;
    const diasEntre = (d, hoje) => Math.round((d - hoje) / 86400000);
    const textoDias = n => n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n > 0 ? `em ${n} dias` : n === -1 ? 'ontem' : `há ${-n} dias`;
    // A compra feita DEPOIS do fechamento (a partir do "melhor dia") entra na PRÓXIMA fatura: o mês de referência passa para o seguinte
    function viradaDaCompra(nomeCartao, dataISO) {
        const c = dadosCartao(nomeCartao); if (!c || !dataISO || !diaValido(c.fechamento)) return null;
        const f = diaValido(c.fechamento), md = cartaoMelhorDia(c), dia = parseInt(dataISO.substring(8, 10)), padrao = dataISO.substring(0, 7);
        const virou = md >= f ? dia >= md : false; // se o melhor dia vem antes do fechamento (ex.: fecha dia 31), não há virada dentro do mês
        return { cartao: nomeCartao, f, md, padrao, virou, sugerido: virou ? mesMais(padrao, 1) : padrao, semConferir: cartaoSemConferir(c), divergente: false };
    }
    function avaliarViradaCompra() {
        const box = document.getElementById('aviso-virada'); if (!box) return null;
        const cartao = document.getElementById('cartao').value, dt = document.getElementById('data-compra-exata').value, ref = document.getElementById('data-compra-ref').value;
        const v = viradaDaCompra(cartao, dt); box.style.display = 'none'; box.innerHTML = '';
        if (!v || !v.virou || !ref || v.semConferir) return v;
        v.divergente = ref !== v.sugerido; box.style.display = 'block';
        if (v.divergente) {
            box.style.cssText = 'display:block; margin-top:8px; padding:8px 10px; border:1px solid var(--primary); border-radius:10px; background:rgba(245,158,11,.10); font-size:0.75rem; line-height:1.4;';
            box.innerHTML = `⚠️ <strong>${escHtml(cartao)} já virou</strong> (fechou dia ${v.f}; melhor dia ${v.md}). Esta compra normalmente entra na fatura de <strong>${formatarMesAno(v.sugerido)}</strong>, mas o mês escolhido é ${formatarMesAno(ref)}. <button class="btn-small" style="margin-top:4px; color:var(--primary);" onclick="usarMesSugerido('${v.sugerido}')">USAR ${formatarMesAno(v.sugerido)}</button>`;
        } else {
            box.style.cssText = 'display:block; margin-top:6px; font-size:0.7rem; color:var(--text-light);';
            box.textContent = `✓ ${cartao} já virou: compra na fatura de ${formatarMesAno(ref)}.`;
        }
        return v;
    }
    function usarMesSugerido(ym) { document.getElementById('data-compra-ref').value = ym; avaliarViradaCompra(); }

    // Fatura cujo mês de referência é "ym" (o mês em que ela FECHA): fecha no dia do fechamento; vence no mesmo mês se o vencimento é depois do fechamento, senão no mês seguinte
    function datasFatura(c, ym) { const f = diaValido(c.fechamento), v = diaValido(c.vencimento); return { fecha: dataNoMes(ym, f), venc: v > f ? dataNoMes(ym, v) : dataNoMes(mesMais(ym, 1), v) }; }
    function faturasDoCartao(c, hoje, despesas) {
        const mesAtual = `${hoje.getFullYear()}-${pushPad(hoje.getMonth() + 1)}`, pagas = c.pagas || [], pend = [], jaPagas = [];
        for (let k = -8; k <= 2; k++) {
            const ref = mesMais(mesAtual, k), dt = datasFatura(c, ref), itens = despesas.filter(d => d.cartao === c.nome && d.dataRef === ref);
            const f = { ref, fecha: dt.fecha, venc: dt.venc, itens, total: itens.reduce((s, d) => s + getValorAjustadoEmprestimo(d), 0), fechada: dt.fecha < hoje, vencida: dt.venc < hoje };
            if (pagas.includes(ref)) { if (itens.length) jaPagas.push(f); continue; }
            if (f.vencida && (ref < '2026-09' || !itens.length)) continue; // fatura vencida e em aberto: de set/26 em diante e com lançamentos (igual ao acordo)
            pend.push(f);
        }
        const lista = pend.filter(f => f.vencida).sort((a, b) => a.venc - b.venc).concat(pend.filter(f => !f.vencida).sort((a, b) => a.venc - b.venc).slice(0, 2));
        lista.jaPagas = jaPagas.slice(-3); return lista;
    }
    // Fatura (e acordo) em aberto que passou do vencimento continua aparecendo, em vermelho, até ser paga
    function marcarFaturaPaga(nome, ref) { const c = dadosCartao(nome); if (!c) return; c.pagas = [...new Set([...(c.pagas || []), ref])].sort(); salvarDB(); atualizarSaldos(); sincronizarManual(true); toast(`✔ Fatura de ${formatarMesAno(ref)} do ${nome} marcada como paga.`); }
    function desfazerFaturaPaga(nome, ref) { const c = dadosCartao(nome); if (!c || !c.pagas) return; c.pagas = c.pagas.filter(x => x !== ref); if (!c.pagas.length) delete c.pagas; salvarDB(); atualizarSaldos(); sincronizarManual(true); toast(`Fatura de ${formatarMesAno(ref)} do ${nome} voltou para em aberto.`); }
    function linhaFatura(f, hoje) {
        const dFecha = diasEntre(f.fecha, hoje), dVenc = diasEntre(f.venc, hoje);
        const fecha = f.fechada ? 'fechada em ' + fmtDM(f.fecha) : 'fecha ' + fmtDM(f.fecha) + ' (' + textoDias(dFecha) + ')';
        const venc = f.vencida ? `<span style="color:var(--danger); font-weight:800;">VENCIDA há ${-dVenc} dia${dVenc === -1 ? '' : 's'}</span> (venceu ${fmtDM(f.venc)})` : `vence ${fmtDM(f.venc)} (${textoDias(dVenc)})`;
        return `${fecha} · ${venc}`;
    }
    function acordosEmAlerta(hoje) {
        const out = [];
        (db.despesas || []).forEach(d => {
            if (!d.isEmprestimo || d.pagoEm) return;
            const ref = d.dataRefOrig || d.dataRef; if (!ref) return;
            const dia = parseInt(String(d.dataCompra || '').split('-')[2]) || 10, venc = dataNoMes(ref, dia), dias = diasEntre(venc, hoje);
            const rolando = ref >= '2026-09' || !!d.jurosRegra;
            if ((rolando && dias <= 30) || (dias >= 0 && dias <= 30)) out.push({ d, venc, dias });
        });
        return out.sort((a, b) => a.venc - b.venc);
    }
    /* ================= SUBCATEGORIA (opcional) ================= */
    // Sugestões: as subcategorias que você já usou (na categoria escolhida); a lista não fica guardada em lugar nenhum, vem dos próprios lançamentos
    function subcategoriasDe(cat) {
        const mapa = new Map(); (db.despesas || []).forEach(d => { const s = (d.subcategoria || '').trim(); if (!s || (cat && d.categoria !== cat)) return; const k = s.toLowerCase(); if (!mapa.has(k)) mapa.set(k, s); });
        return [...mapa.values()].sort((a, b) => a.localeCompare(b));
    }
    function atualizarListaSubcat(cat) { const dl = document.getElementById('dl-subcategorias'); if (dl) dl.innerHTML = subcategoriasDe(cat).map(s => `<option value="${escHtml(s)}">`).join(''); }
    function canonSub(cat, texto) { // mesma subcategoria com maiúsculas/minúsculas diferentes vira uma só (usa a grafia que já existe)
        const t = String(texto || '').replace(/\s+/g, ' ').trim(); if (!t) return ''; const ja = subcategoriasDe(cat).find(x => x.toLowerCase() === t.toLowerCase()); return ja || t;
    }

    /* ================= PAPEL DO ADMINISTRADOR (confirmado pela nuvem) ================= */
    let cadastroVazio = null; // null = ainda não consultado
    function ehAdminEfetivo() {
        if (!currentUser || currentUser.role !== 'admin') return false;
        if (!urlNuvem()) return true;                        // sem nuvem: administrador só deste aparelho
        if (currentUser.roleNuvem === 'admin') return true;  // confirmado pela nuvem
        return cadastroVazio === true;                       // cadastro central ainda sem administrador: o dono pode configurar
    }
    function aplicarPainelAdmin() { const p = document.getElementById('admin-panel'); if (p) p.style.display = ehAdminEfetivo() ? 'block' : 'none'; }
    // Com a nuvem, quem manda no perfil é o cadastro central: um usuário que não é administrador LÁ não vê nada de administração aqui
    async function atualizarPapelNuvem() {
        if (!currentUser) return; if (!urlNuvem() || !navigator.onLine) return aplicarPainelAdmin();
        const eu = currentUser;
        try {
            const r = await nuvemPost({ acao: 'login', usuario: nomeNuvem(eu.nome), h: hashLogin(eu.nome, eu.pin) });
            if (currentUser !== eu) return;
            if (r && r.ok && r.usuario) { cadastroVazio = false; eu.roleNuvem = r.usuario.role === 'admin' ? 'admin' : 'user'; eu.role = eu.roleNuvem; if (r.usuario.email) eu.email = r.usuario.email; }
            else if (r && r.erro === 'sem_usuarios') cadastroVazio = true;
            else if (r && (r.erro === 'credenciais' || r.erro === 'desativado')) { cadastroVazio = false; eu.roleNuvem = 'user'; }
            try { gravarRoot(); } catch (e) {}
        } catch (e) {}
        aplicarPainelAdmin();
    }

    /* ================= BACKUP NO GOOGLE DRIVE: automático, com status ================= */
    function backupHoras() { const v = localStorage.getItem('gc_bkp_horas_' + currentUser.id); return v === null ? 12 : parseInt(v) || 0; } // 0 = desligado
    function salvarBackupHoras() { localStorage.setItem('gc_bkp_horas_' + currentUser.id, document.getElementById('bkp-horas').value); atualizarStatusBackup(); toast('Backup automático ajustado.'); }
    function registrarResultadoBackup(bk, avisar) {
        if (!currentUser || !bk) return; const id = currentUser.id;
        if (bk.ok) { localStorage.setItem('gc_bkp_ult_' + id, JSON.stringify({ ts: Date.now(), arquivo: bk.arquivo, pasta: bk.pasta })); localStorage.removeItem('gc_bkp_erro_' + id); if (avisar) toast('✅ Backup salvo no Drive: ' + bk.arquivo); }
        else if (bk.ok === false) { localStorage.setItem('gc_bkp_erro_' + id, bk.erro || 'erro'); if (avisar) toast('O backup no Drive falhou: ' + (bk.erro || 'erro') + '. Peça ao administrador para rodar "autorizar" no Google.', 'erro'); }
        atualizarStatusBackup();
    }
    function atualizarStatusBackup() {
        const el = document.getElementById('status-backup'); if (!el || !currentUser) return; const id = currentUser.id; let u = null; try { u = JSON.parse(localStorage.getItem('gc_bkp_ult_' + id)); } catch (e) {}
        const erro = localStorage.getItem('gc_bkp_erro_' + id), sel = document.getElementById('bkp-horas'); if (sel) sel.value = String(backupHoras());
        if (!urlNuvem()) { el.textContent = 'A nuvem ainda não foi configurada: sem backup no Drive.'; return; }
        el.innerHTML = (u ? `✅ Último backup no Drive: <strong>${fmtSnap(u.ts)}</strong> (${escHtml(u.pasta)}/${escHtml(u.arquivo)}).` : 'Nenhum backup no Drive feito por este aparelho ainda.') + (erro ? `<br><span style="color:var(--danger);">⚠️ O último backup falhou: ${escHtml(erro)}. Peça ao administrador para rodar "autorizar" no Google.</span>` : '');
    }
    async function fazerBackupAgora(manual) {
        if (!currentUser) return;
        if (!urlNuvem()) { if (manual) toast('A nuvem ainda não foi configurada (fale com o administrador).', 'erro'); return; }
        if (!navigator.onLine) { if (manual) toast('Sem internet.', 'erro'); return; }
        try {
            if (localStorage.getItem(chavePendente()) === '1') { // garante que a nuvem tem tudo antes do backup
                const e = await nuvemPost({ ...authAtual(), dados: pacoteDoUsuario(false), versao: 'v4' });
                if (e && e.erro === 'sem_acesso') return tratarSemAcesso(e.motivo, manual); if (e && e.ok) localStorage.removeItem(chavePendente());
            }
            const j = await nuvemPost({ ...authAtual(), acao: 'backup_agora' });
            if (j && j.erro === 'sem_acesso') return tratarSemAcesso(j.motivo, manual);
            registrarResultadoBackup(j && j.backup ? j.backup : { ok: false, erro: (j && j.erro) || 'sem resposta da nuvem' }, manual);
        } catch (e) { if (manual) toast('Não consegui falar com a nuvem.', 'erro'); }
    }
    function backupAutomatico() { // a cada X horas (padrão 12), sozinho; no máximo 1 tentativa por hora
        if (!currentUser || !urlNuvem() || !navigator.onLine || bloqueado()) return; const h = backupHoras(); if (!h) return; const id = currentUser.id; let ult = 0;
        try { ult = (JSON.parse(localStorage.getItem('gc_bkp_ult_' + id)) || {}).ts || 0; } catch (e) {}
        const tent = parseInt(localStorage.getItem('gc_bkp_tent_' + id)) || 0;
        if (Date.now() - ult >= h * 3600000 && Date.now() - tent >= 3600000) { localStorage.setItem('gc_bkp_tent_' + id, String(Date.now())); fazerBackupAgora(false); }
    }
    async function adminBackupTodosAgora() {
        if (!urlNuvem() || !navigator.onLine) return toast('Sem nuvem ou sem internet.', 'erro');
        try { const r = await nuvemPost({ acao: 'admin_backup_todos', admin: authAtual() });
            toast(r && r.ok ? `✅ Backup completo de ${r.feitos} usuário(s) salvo no Drive` + (r.falhas && r.falhas.length ? '; falharam: ' + r.falhas.join(', ') : '.') : (msgErroNuvem[r && r.erro] || ('Não foi possível: ' + (r && r.erro))), r && r.ok && !(r.falhas || []).length ? 'ok' : 'erro');
        } catch (e) { toast('Não consegui falar com a nuvem.', 'erro'); }
    }

    /* ================= LIMPEZA DE DADOS ANTIGOS (administrador) ================= */
    function limiteLimpeza() { const m = document.getElementById('purge-mes').value, a = parseInt(document.getElementById('purge-ano').value); return a >= 2000 && a <= 2100 ? `${a}-${m}` : null; }
    function proximoMes(ym) { let [a, m] = ym.split('-').map(Number); m++; if (m > 12) { m = 1; a++; } return `${a}-${pushPad(m)}`; }
    function calcularLimpeza(lim) {
        const noPeriodo = db.despesas.filter(d => d.dataRef && d.dataRef <= lim);
        const protegidas = noPeriodo.filter(d => d.isEmprestimo && !d.pagoEm && ((d.dataRefOrig || d.dataRef) >= '2026-09' || d.jurosRegra)); // acordo em aberto não se apaga
        const apagarD = noPeriodo.filter(d => !protegidas.includes(d)), apagarP = db.pagamentos.filter(p => p.dataRef && p.dataRef <= lim);
        const saldos = {}; apagarD.forEach(d => { saldos[d.pessoa] = (saldos[d.pessoa] || 0) + getValorAjustadoEmprestimo(d); }); apagarP.forEach(p => { saldos[p.pessoa] = (saldos[p.pessoa] || 0) - p.valor; });
        return { apagarD, apagarP, protegidas, saldos };
    }
    function previaLimpeza() {
        const lim = limiteLimpeza(), el = document.getElementById('purge-previa'); if (!lim) { el.textContent = 'Informe o ano.'; return null; }
        const r = calcularLimpeza(lim), manter = document.getElementById('purge-saldo').checked, devendo = Object.entries(r.saldos).filter(([, v]) => v > 0.01);
        el.innerHTML = `<strong>Até ${formatarMesAno(lim)}:</strong> ${r.apagarD.length} lançamento(s) (${brl(r.apagarD.reduce((s, d) => s + getValorAjustadoEmprestimo(d), 0))}) e ${r.apagarP.length} recebimento(s) (${brl(r.apagarP.reduce((s, p) => s + p.valor, 0))}) seriam apagados.`
            + (r.protegidas.length ? `<br>${r.protegidas.length} acordo(s) em aberto NÃO serão apagados.` : '')
            + (manter ? (devendo.length ? '<br>Continua nas contas como "Saldo anterior": ' + devendo.map(([p, v]) => `${escHtml(p)} ${brl(v)}`).join(', ') : '<br>Ninguém fica devendo desse período.') : '<br><strong style="color:var(--danger);">Sem "Saldo anterior": o que as pessoas devem desse período deixa de existir.</strong>');
        return r;
    }
    async function executarLimpeza() {
        const lim = limiteLimpeza(); if (!lim) return toast('Informe o mês e o ano.', 'erro'); const r = previaLimpeza(); if (!r) return;
        if (!r.apagarD.length && !r.apagarP.length) return toast('Não há nada para apagar até ' + formatarMesAno(lim) + '.', 'erro');
        const manter = document.getElementById('purge-saldo').checked;
        if ((prompt(`Vai apagar ${r.apagarD.length} lançamento(s) e ${r.apagarP.length} recebimento(s) até ${formatarMesAno(lim)}.\n\nUma cópia de segurança será baixada antes.\n\nDigite APAGAR para confirmar:`) || '').trim().toUpperCase() !== 'APAGAR') return;
        exportarBackup(true); await criarSnapshot('Antes de limpar dados antigos');
        const idsD = new Set(r.apagarD.map(d => d.id)), idsP = new Set(r.apagarP.map(p => p.id));
        db.despesas = db.despesas.filter(d => !idsD.has(d.id)); db.pagamentos = db.pagamentos.filter(p => !idsP.has(p.id));
        if (manter) { const prox = proximoMes(lim), rotulo = formatarMesAno(lim); let base = Date.now();
            Object.entries(r.saldos).forEach(([p, v]) => {
                if (v > 0.01) db.despesas.push({ id: ++base, desc: 'Saldo anterior (até ' + rotulo + ')', valor: Math.round(v * 100) / 100, pessoa: p, cartao: null, dataCompra: prox + '-01', dataRef: prox, categoria: '📌 Saldo anterior', comprovante: null, isAssinatura: false, assinaturaId: null });
                else if (v < -0.01) db.pagamentos.push({ id: ++base, desc: 'Crédito anterior (até ' + rotulo + ')', pessoa: p, valor: Math.round(-v * 100) / 100, data: prox + '-01', dataRef: prox, comprovante: null, isAssinatura: false, assinaturaId: null });
            }); }
        sanearDataset(db); compactarComprovantes(); salvarDB(); carregarSelectsGerais(); atualizarTelaAtual(); if (!temMovimento(db)) localStorage.setItem(chForcar(), '1'); sincronizarManual(true);
        document.getElementById('purge-previa').textContent = ''; toast('✅ Dados até ' + formatarMesAno(lim) + ' apagados.');
    }

    /* ================= CADASTRO CENTRAL (nuvem): entrar em QUALQUER aparelho com nome e PIN ================= */
    const SHA_K = (() => { const k = [], h = []; let n = 2; while (k.length < 64) { let primo = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { primo = false; break; } if (primo) { k.push(((Math.cbrt(n) % 1) * 4294967296) | 0); if (h.length < 8) h.push(((Math.sqrt(n) % 1) * 4294967296) | 0); } n++; } return { k, h }; })();
    function sha256hex(txt) { // SHA-256 (o PIN nunca sai do aparelho: só esta "impressão digital" dele)
        const m = unescape(encodeURIComponent(String(txt))), l = m.length, rotr = (x, n) => (x >>> n) | (x << (32 - n)); const w = [];
        for (let i = 0; i < l; i++) w[i >> 2] |= m.charCodeAt(i) << (24 - (i % 4) * 8);
        w[l >> 2] |= 0x80 << (24 - (l % 4) * 8);
        const total = (((l + 8) >> 6) + 1) * 16; for (let i = 0; i < total; i++) if (w[i] === undefined) w[i] = 0; w[total - 1] = l * 8;
        const H = SHA_K.h.slice(0), K = SHA_K.k;
        for (let b = 0; b < total; b += 16) {
            const x = new Array(64); for (let t = 0; t < 16; t++) x[t] = w[b + t] | 0;
            for (let t = 16; t < 64; t++) { const s0 = rotr(x[t - 15], 7) ^ rotr(x[t - 15], 18) ^ (x[t - 15] >>> 3), s1 = rotr(x[t - 2], 17) ^ rotr(x[t - 2], 19) ^ (x[t - 2] >>> 10); x[t] = (x[t - 16] + s0 + x[t - 7] + s1) | 0; }
            let [a, b2, c, d, e, f, g, h] = H;
            for (let t = 0; t < 64; t++) { const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25), ch = (e & f) ^ (~e & g), t1 = (h + S1 + ch + K[t] + x[t]) | 0, S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22), maj = (a & b2) ^ (a & c) ^ (b2 & c), t2 = (S0 + maj) | 0; h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b2; b2 = a; a = (t1 + t2) | 0; }
            H[0] = (H[0] + a) | 0; H[1] = (H[1] + b2) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0; H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
        }
        return H.map(v => ('00000000' + (v >>> 0).toString(16)).slice(-8)).join('');
    }
    // Mesmo nome "canônico" do script do Google
    function nomeNuvem(nome) { return String(nome == null ? '' : nome).replace(/[\[\]\*\?\:\/\\]/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 90) || 'GERAL'; }
    function hashLogin(nome, pin) { return sha256hex(nomeNuvem(nome).toUpperCase() + ':' + pin); }
    async function nuvemPost(corpo) { const r = await fetch(urlNuvem(), { method: 'POST', body: JSON.stringify(corpo) }); return r.json(); }
    function authAtual() { return { usuario: nomeNuvem(currentUser.nome), h: hashLogin(currentUser.nome, currentUser.pin) }; }
    const msgErroNuvem = { credenciais: 'Nome ou PIN incorretos!', bloqueado: 'Muitas tentativas erradas. Aguarde 15 minutos.', desativado: 'Seu acesso está desativado. Fale com o administrador.', sem_usuarios: 'O cadastro central ainda não tem usuários: o administrador precisa configurá-lo.', codigo_incorreto: 'Código do administrador incorreto.', nao_admin: 'Só o administrador pode fazer isso.' };
    async function loginNuvem(nome, pin) { try { return await nuvemPost({ acao: 'login', usuario: nomeNuvem(nome), h: hashLogin(nome, pin) }); } catch (e) { return { ok: false, erro: 'rede' }; } }
    // Cria (ou atualiza) neste aparelho o usuário confirmado pela nuvem; o perfil vem SEMPRE do cadastro central
    function adotarUsuarioDaNuvem(info, pin) {
        const nome = info.nome; let u = ROOT.usuarios.find(x => nomeNuvem(x.nome).toUpperCase() === nomeNuvem(nome).toUpperCase());
        if (!u) { u = { id: 'u_' + sha256hex(nomeNuvem(nome).toUpperCase()).substring(0, 12), nome, pin, role: info.role === 'admin' ? 'admin' : 'user', ativo: true }; ROOT.usuarios.push(u); }
        else { u.pin = pin; u.role = info.role === 'admin' ? 'admin' : 'user'; u.ativo = true; delete u.pinTemp; delete u.pinTempAte; }
        if (info.email) u.email = info.email;
        try { gravarRoot(); } catch (e) {} return u;
    }
    // Administrador: avisa se o cadastro central está vazio ou se há usuários só deste aparelho
    let avisouCadastroCentral = false;
    async function verificarCadastroCentral() {
        if (!currentUser || currentUser.role !== 'admin' || !urlNuvem() || !navigator.onLine || avisouCadastroCentral) return;
        try {
            const st = await nuvemPost({ acao: 'status_cadastro' }); const linhas = [];
            if (st && st.vazio) linhas.push('O cadastro central de usuários ainda não tem administrador. No Google, rode a função "definirAdministrador" (veja o LEIA-ME) e depois toque em REGISTRAR NO CADASTRO CENTRAL.');
            else if (st && st.ok) { const l = await nuvemPost({ acao: 'admin_listar', admin: authAtual() });
                if (l && l.ok) { const nomes = new Set(l.usuarios.map(u => nomeNuvem(u.nome).toUpperCase())); const faltam = ROOT.usuarios.filter(u => u.pin && !nomes.has(nomeNuvem(u.nome).toUpperCase()));
                    if (faltam.length) linhas.push(faltam.length + ' usuário(s) existem só neste aparelho: ' + faltam.map(u => u.nome).join(', ') + '. Envie para o cadastro central.'); } }
            if (linhas.length) { avisouCadastroCentral = true; mostrarAvisoApp([{ titulo: 'Cadastro central de usuários', linhas, botao: { texto: 'ABRIR', js: 'abrirCardCadastroCentral();' } }]); }
        } catch (e) {}
    }
    function abrirCardCadastroCentral() { abrirAjuste(); const c = document.getElementById('card-cadastro-central'); if (c) { c.classList.add('open'); c.scrollIntoView(); } carregarConfigAdmin(); }
    // Registra o administrador (se o cadastro estiver vazio) e envia os usuários que só existem neste aparelho
    async function registrarNoCadastroCentral() {
        if (!urlNuvem()) return toast('Configure primeiro a URL da nuvem (campo "Nuvem do app", acima).', 'erro');
        if (!navigator.onLine) return toast('Sem internet.', 'erro');
        let st; try { st = await nuvemPost({ acao: 'status_cadastro' }); } catch (e) { return toast('Não consegui falar com a nuvem.', 'erro'); }
        if (st && st.vazio) return alert('O cadastro central ainda não tem administrador.\n\nNo Google: abra o script (Extensões > Apps Script), escreva o seu nome e PIN em ADMIN_NOME e ADMIN_PIN, rode a função "definirAdministrador" e volte aqui. Use o mesmo nome e PIN do seu login neste app.');
        await enviarUsuariosLocaisParaNuvem();
    }
    async function enviarUsuariosLocaisParaNuvem() {
        const l = await nuvemPost({ acao: 'admin_listar', admin: authAtual() }).catch(() => null);
        if (!l || !l.ok) return toast('Só um administrador registrado no cadastro central pode enviar usuários.', 'erro');
        const nomes = new Set(l.usuarios.map(u => nomeNuvem(u.nome).toUpperCase())); let enviados = 0; const falhas = [];
        for (const u of ROOT.usuarios) {
            if (!u.pin || nomes.has(nomeNuvem(u.nome).toUpperCase())) continue; // quem já está no cadastro central NÃO é sobrescrito
            try { const r = await nuvemPost({ acao: 'admin_salvar_usuario', admin: authAtual(), alvo: { usuario: nomeNuvem(u.nome), h: hashLogin(u.nome, u.pin), role: u.role === 'admin' ? 'admin' : 'user', ativo: u.ativo !== false, email: u.email || '' } }); if (r && r.ok) enviados++; else falhas.push(u.nome); } catch (e) { falhas.push(u.nome); }
        }
        toast(`✅ Cadastro central: ${enviados} usuário(s) enviado(s)` + (falhas.length ? '; falharam: ' + falhas.join(', ') : '.'), falhas.length ? 'erro' : 'ok');
        carregarConfigAdmin();
    }

    /* ================= PWA: SERVICE WORKER ================= */
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            const tinhaControle = !!navigator.serviceWorker.controller;
            navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => reg.update()).catch(() => {});
            let recarregou = false;
            navigator.serviceWorker.addEventListener('controllerchange', () => { if (tinhaControle && !recarregou) { recarregou = true; recarregarSuave(); } });
        });
    }

/* ================= GESTCARD 2.0 — MÓDULOS EVOLUTIVOS =================
   Migração aditiva: não remove nem renomeia campos do formato v4. */
function gc20MesAtual(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;}
function gc20Init(){if(!currentUser)return;normalizarDataset(db);if(!document.getElementById('gc20-mes').value)document.getElementById('gc20-mes').value=gc20MesAtual();gc20RenderTudo();}
function gc20Esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function gc20Din(v){return brl(Number(v)||0);}
function gc20Resumo(mes){const ds=(db.despesas||[]).filter(x=>String(x.dataRef||x.dataCompra||'').slice(0,7)===mes),ps=(db.pagamentos||[]).filter(x=>String(x.dataRef||x.data||'').slice(0,7)===mes);const compras=ds.reduce((a,x)=>a+(Number(x.valor)||0),0),receb=ps.reduce((a,x)=>a+(Number(x.valor)||0),0);return {mes,compras,receb,diferenca:compras-receb,qtdCompras:ds.length,qtdReceb:ps.length};}
function gc20RenderTudo(){if(!currentUser)return;const mes=document.getElementById('gc20-mes')?.value||gc20MesAtual(),r=gc20Resumo(mes),el=document.getElementById('gc20-resumo');if(el)el.innerHTML=`<div class="metric"><small>Compras / faturas ref.</small><strong>${gc20Din(r.compras)}</strong></div><div class="metric"><small>Recebimentos ref.</small><strong style="color:var(--success)">${gc20Din(r.receb)}</strong></div><div class="metric"><small>Diferença de fluxo</small><strong style="color:${r.diferenca>0?'var(--danger)':'var(--success)'}">${gc20Din(r.diferenca)}</strong></div><div class="metric"><small>Movimentações</small><strong>${r.qtdCompras+r.qtdReceb}</strong></div>`;gc20RenderComparativo(mes);gc20RenderAlertas();gc20RenderFechamentos();gc20RenderInadimplencia();gc20LixeiraRender();gc20RenderPermissoes();}
function gc20RenderComparativo(mes){const el=document.getElementById('gc20-comparativo');if(!el)return;const [a,m]=mes.split('-').map(Number),prev=new Date(a,m-2,1),pm=`${prev.getFullYear()}-${String(prev.getMonth()+1).padStart(2,'0')}`,r=gc20Resumo(mes),p=gc20Resumo(pm),max=Math.max(r.compras,r.receb,p.compras,p.receb,1);const bar=(label,v)=>`<div style="margin:7px 0;"><div style="display:flex;justify-content:space-between;font-size:.75rem"><span>${label}</span><strong>${gc20Din(v)}</strong></div><div style="height:9px;background:var(--border);border-radius:8px;overflow:hidden"><div style="height:100%;width:${Math.max(1,v/max*100)}%;background:var(--primary);border-radius:8px"></div></div></div>`;el.innerHTML=`<strong>Comparativo: ${formatarMesAno(pm)} × ${formatarMesAno(mes)}</strong>${bar('Compras — mês selecionado',r.compras)}${bar('Compras — mês anterior',p.compras)}${bar('Recebimentos — mês selecionado',r.receb)}${bar('Recebimentos — mês anterior',p.receb)}`;}
function gc20RenderAlertas(){const el=document.getElementById('gc20-alertas');if(!el)return;const hoje=new Date();hoje.setHours(0,0,0,0);let vencidas=0,proximas=0;for(const d of db.despesas||[]){const c=dadosCartao(d.cartao);if(!c||!d.dataRef)continue;try{const dt=datasFatura(c,d.dataRef).venc;dt.setHours(0,0,0,0);if(dt<hoje)vencidas++;else if((dt-hoje)/86400000<=7)proximas++;}catch(e){}}const pend=localStorage.getItem(chavePendente())==='1';const snap=currentUser?Number(localStorage.getItem('gc_snap_ts_'+currentUser.id)||0):0;const backupAntigo=!snap||Date.now()-snap>7*86400000;const itens=[];if(vencidas)itens.push(`⚠️ ${vencidas} parcela(s) com vencimento estimado ultrapassado`);if(proximas)itens.push(`📅 ${proximas} parcela(s) com vencimento nos próximos 7 dias`);if(pend)itens.push('☁️ Existem alterações aguardando sincronização');if(backupAntigo)itens.push('💾 Não há ponto de restauração recente detectado neste aparelho');el.innerHTML=`<strong>Central de notificações</strong><div class="helper" style="margin-top:5px">${itens.length?itens.map(gc20Esc).join('<br>'):'✓ Nenhum alerta local identificado.'}</div>`;}
function gc20RenderInadimplencia(){const el=document.getElementById('gc20-inadimplencia');if(!el)return;const hoje=new Date();hoje.setHours(0,0,0,0);const atras=[];for(const d of db.despesas||[]){const c=dadosCartao(d.cartao);if(!c||!d.dataRef)continue;try{const venc=datasFatura(c,d.dataRef).venc;venc.setHours(0,0,0,0);if(venc<hoje)atras.push({d,venc});}catch(e){}}atras.sort((a,b)=>a.venc-b.venc);el.innerHTML=atras.length?`<div class="helper">${atras.length} parcela(s) com vencimento estimado ultrapassado · total bruto ${gc20Din(atras.reduce((s,x)=>s+(Number(x.d.valor)||0),0))}</div>`+atras.slice(0,100).map(x=>`<div class="aj-linha" style="display:block;padding:8px 0"><strong>${gc20Esc(x.d.pessoa||'Sem pessoa')} — ${gc20Din(x.d.valor)}</strong><div class="helper">${gc20Esc(x.d.desc||'Compra')} · ${gc20Esc(x.d.cartao)} · referência ${gc20Esc(x.d.dataRef)} · vencimento ${x.venc.toLocaleDateString('pt-BR')}</div></div>`).join(''):'<div class="helper" style="color:var(--success)">Nenhuma parcela com vencimento estimado ultrapassado foi encontrada.</div>';}
function gc20FecharMes(){if(!currentUser)return;const mes=document.getElementById('gc20-mes').value||gc20MesAtual(),r=gc20Resumo(mes);const ja=db.gc20Fechamentos.find(x=>x.mes===mes);if(ja&&!ehAdminEfetivo())return toast('Este mês já possui fechamento. Somente administrador pode reabrir.', 'erro');if(ja){if(!confirm('Este mês já foi fechado. Deseja substituir a fotografia do fechamento?'))return;db.gc20Fechamentos=db.gc20Fechamentos.filter(x=>x.mes!==mes);}if(!confirm(`Confirmar fechamento de ${formatarMesAno(mes)}?\nCompras: ${gc20Din(r.compras)}\nRecebimentos: ${gc20Din(r.receb)}\nDiferença de fluxo: ${gc20Din(r.diferenca)}\n\nNenhum lançamento será bloqueado ou alterado.`))return;db.gc20Fechamentos.push({...r,fechadoEm:new Date().toISOString(),fechadoPor:currentUser.nome||'Usuário'});salvarDB();gc20RenderFechamentos();toast('Fechamento registrado.');}
function gc20ReabrirMes(mes){if(!ehAdminEfetivo())return toast('Apenas administrador pode reabrir fechamento.','erro');if(!confirm('Reabrir o fechamento de '+formatarMesAno(mes)+'? O registro histórico será preservado na auditoria.'))return;const f=db.gc20Fechamentos.find(x=>x.mes===mes);if(f){f.reabertoEm=new Date().toISOString();f.reabertoPor=currentUser.nome;f.status='reaberto';}salvarDB();gc20RenderFechamentos();}
function gc20RenderFechamentos(){const el=document.getElementById('gc20-fechamentos-lista');if(!el)return;const mes=document.getElementById('gc20-mes')?.value||gc20MesAtual(),r=gc20Resumo(mes),f=db.gc20Fechamentos.find(x=>x.mes===mes);const resumo=document.getElementById('gc20-fechamento-resumo');if(resumo)resumo.innerHTML=f?`Fechado em ${new Date(f.fechadoEm).toLocaleString('pt-BR')} por ${gc20Esc(f.fechadoPor)}. ${Math.abs(f.compras-r.compras)>.009||Math.abs(f.receb-r.receb)>.009?'⚠️ Existem diferenças em relação à fotografia salva.':'✓ Totais conferem com a fotografia salva.'}`:`Mês ainda não fechado. Compras: ${gc20Din(r.compras)} · Recebimentos: ${gc20Din(r.receb)}.`;el.innerHTML=(db.gc20Fechamentos||[]).slice().sort((a,b)=>b.mes.localeCompare(a.mes)).map(x=>`<div class="aj-linha" style="display:flex;justify-content:space-between;gap:8px"><span><strong>${formatarMesAno(x.mes)}</strong><br><small>${gc20Esc(x.status||'Fechado')} · ${gc20Din(x.compras)}</small></span>${x.status==='reaberto'?'':`<button class="btn-small" onclick="gc20ReabrirMes('${x.mes}')">REABRIR</button>`}</div>`).join('')||'<p class="helper">Nenhum mês fechado ainda.</p>';}
function gc20LixeiraRender(){const el=document.getElementById('gc20-lixeira-lista');if(!el)return;const l=db.gc20Lixeira||[];el.innerHTML=l.length?l.slice().reverse().slice(0,100).map(x=>`<div class="aj-linha" style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span><strong>${gc20Esc(x.item?.desc||'Registro')}</strong><br><small>${x.tipo==='despesas'?'Compra':'Recebimento'} · ${gc20Esc(x.item?.pessoa||'')} · ${gc20Din(x.item?.valor)} · ${new Date(x.excluidoEm).toLocaleString('pt-BR')}</small></span><span style="display:flex;gap:5px"><button class="btn-small" onclick="gc20Restaurar('${x.uid}')">RESTAURAR</button><button class="btn-small" style="color:var(--danger)" onclick="gc20ExcluirDefinitivo('${x.uid}')">APAGAR</button></span></div>`).join(''):'<p class="helper">A lixeira está vazia.</p>';}
function gc20Restaurar(uid){const i=db.gc20Lixeira.findIndex(x=>x.uid===uid);if(i<0)return;const x=db.gc20Lixeira[i],arr=db[x.tipo];if(!Array.isArray(arr))return toast('Tipo de registro inválido.','erro');if(arr.some(y=>String(y.id)===String(x.item.id)))return toast('Já existe um registro com este identificador. A restauração foi cancelada.','erro');if(!confirm('Restaurar '+(x.item.desc||'este registro')+'?'))return;arr.push(x.item);db.gc20Lixeira.splice(i,1);salvarDB();atualizarTelaAtual();gc20LixeiraRender();sincronizarManual(true);toast('Registro restaurado.');}
function gc20ExcluirDefinitivo(uid){if(!ehAdminEfetivo())return toast('A exclusão definitiva exige administrador.','erro');const i=db.gc20Lixeira.findIndex(x=>x.uid===uid);if(i<0)return;if(!confirm('Apagar definitivamente este registro da lixeira? Esta ação não poderá ser desfeita.'))return;db.gc20Lixeira.splice(i,1);salvarDB();gc20LixeiraRender();sincronizarManual(true);}
function gc20EnviarLixeira(tipo,ids){const arr=db[tipo],set=new Set(ids.map(String)),alvos=arr.filter(x=>set.has(String(x.id)));if(!alvos.length)return;const gid='gc20_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);alvos.forEach(item=>db.gc20Lixeira.push({uid:gid+'_'+item.id,tipo,item:JSON.parse(JSON.stringify(item)),excluidoEm:new Date().toISOString(),excluidoPor:currentUser?.nome||'Usuário'}));db[tipo]=arr.filter(x=>!set.has(String(x.id)));}
/* Substitui a exclusão definitiva de compra/recebimento por exclusão recuperável. */
const gc20ExcluirOriginal=excluirLançamentoModal;
excluirLançamentoModal=function(){const id=parseInt(document.getElementById('edit-id').value),tipoUI=document.getElementById('edit-tipo').value,tipo=tipoUI==='desp'?'despesas':'pagamentos',arr=db[tipo],obj=arr.find(x=>x.id===id);if(!obj)return;let ids=[id];if((String(obj.desc||'').match(/\(\d+\/\d+\)/)||obj.isAssinatura||obj.isEmprestimo)&&confirm('Deseja enviar TODAS AS COBRANÇAS FUTURAS deste lançamento para a lixeira também?')){const k=getGroupKey(obj);ids=arr.filter(x=>getGroupKey(x)===k&&x.dataRef>=obj.dataRef).map(x=>x.id);}else if(!confirm('Enviar este registro para a lixeira? Você poderá restaurá-lo depois.'))return;gc20EnviarLixeira(tipo,ids);salvarDB();fecharModais();atualizarTelaAtual();gc20LixeiraRender();sincronizarManual(true);toast(ids.length>1?`${ids.length} registros enviados para a lixeira.`:'Registro enviado para a lixeira.');};
function gc20CsvCell(v){let s=String(v==null?'':v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function gc20ExportarRelatorio(modo){if(!currentUser)return;const mes=document.getElementById('gc20-mes')?.value||gc20MesAtual();let linhas=[['Tipo','ID','Data','Mês referência','Descrição','Pessoa','Cartão','Categoria','Valor']];(db.despesas||[]).filter(x=>modo==='completo'||String(x.dataRef||x.dataCompra||'').slice(0,7)===mes).forEach(x=>linhas.push(['Compra',x.id,x.dataCompra||'',x.dataRef||'',x.desc||'',x.pessoa||'',x.cartao||'',x.categoria||'',Number(x.valor)||0]));(db.pagamentos||[]).filter(x=>modo==='completo'||String(x.dataRef||x.data||'').slice(0,7)===mes).forEach(x=>linhas.push(['Recebimento',x.id,x.data||'',x.dataRef||'',x.desc||'',x.pessoa||'','','',Number(x.valor)||0]));const csv='\uFEFF'+linhas.map(r=>r.map(gc20CsvCell).join(';')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`GestCard_${modo==='mes'?mes:'historico'}_${currentUser.id}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);}
async function gc20ExportarXlsx(){if(!currentUser)return;try{await carregarSheetJS();const mes=document.getElementById('gc20-mes')?.value||gc20MesAtual(),compras=(db.despesas||[]).map(x=>({ID:x.id,Data:x.dataCompra||'',Referencia:x.dataRef||'',Descricao:x.desc||'',Pessoa:x.pessoa||'',Cartao:x.cartao||'',Categoria:x.categoria||'',Valor:Number(x.valor)||0})),receb=(db.pagamentos||[]).map(x=>({ID:x.id,Data:x.data||'',Referencia:x.dataRef||'',Descricao:x.desc||'',Pessoa:x.pessoa||'',Valor:Number(x.valor)||0})),r=gc20Resumo(mes),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(compras),'Compras');XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(receb),'Recebimentos');XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([['Resumo',formatarMesAno(mes)],['Compras',r.compras],['Recebimentos',r.receb],['Diferença de fluxo',r.diferenca]]),'Resumo');XLSX.writeFile(wb,`GestCard_Relatorio_${mes}.xlsx`);}catch(e){toast('Não foi possível gerar o Excel: '+(e.message||'verifique a conexão.'),'erro');}}
function gc32GerarFaturaA4(){
  if(!currentUser)return;
  if(extratoModo==='receb')return toast('A FATURA A4 está disponível no modo TUDO ou COMPRAS.','erro');
  const filtroEl=document.getElementById('extrato-filtro-global');
  const pessoaEl=document.getElementById('extrato-pessoa');
  const buscaEl=document.getElementById('extrato-busca');
  if(!filtroEl||!pessoaEl)return;
  // Reutiliza os filtros ativos do Extrato, sem pedir mês ou seleção adicional.
  const range=getFiltroRange('extrato-filtro-global','extrato-dt-ini','extrato-dt-fim');
  const pessoaFiltro=pessoaEl.value||'TODOS';
  const busca=(buscaEl?.value||'').trim().toLowerCase();
  const compras=obterDespesasPermitidas().filter(d=>{
    if(!d||!d.cartao)return false;
    if(pessoaFiltro!=='TODOS'&&d.pessoa!==pessoaFiltro)return false;
    if(cartoesSelExt.length>0&&!cartoesSelExt.includes(d.cartao))return false;
    if(!casaBusca(d,busca))return false;
    return dentroDoPeriodo(d,range);
  });
  if(!compras.length)return toast('Não há compras de cartão dentro dos filtros atuais do Extrato.','erro');
  const esc=gc20Esc;
  const brData=v=>{const x=String(v||'');const m=x.match(/^(\d{4})-(\d{2})-(\d{2})/);return m?`${m[3]}/${m[2]}/${m[1]}`:esc(x||'—');};
  const periodoTexto=(()=>{
    if(filtroEl.value==='PERSONALIZADO'){
      const ini=document.getElementById('extrato-dt-ini')?.value||'—',fim=document.getElementById('extrato-dt-fim')?.value||'—';
      return `PERSONALIZADO: ${brData(ini)} ATÉ ${brData(fim)}`;
    }
    return filtroEl.options[filtroEl.selectedIndex]?.text||'PERÍODO ATUAL DO EXTRATO';
  })();
  const porCartao={};
  compras.forEach(d=>{const cartao=String(d.cartao||'SEM CARTÃO');(porCartao[cartao]??=[]).push(d);});
  const cartoes=Object.keys(porCartao).sort((a,b)=>a.localeCompare(b,'pt-BR'));
  let totalGeral=0;
  const blocos=cartoes.map(cartao=>{
    const itens=porCartao[cartao].slice().sort((a,b)=>{
      const da=String(a.dataCompra||a.dataRef||'');const db=String(b.dataCompra||b.dataRef||'');
      return da.localeCompare(db)||String(a.pessoa||'').localeCompare(String(b.pessoa||''),'pt-BR')||String(a.desc||'').localeCompare(String(b.desc||''),'pt-BR');
    });
    const totalCartao=itens.reduce((acc,d)=>acc+(Number(d.valor)||0),0);totalGeral+=totalCartao;
    const linhas=itens.map(d=>{
      const descricao=String(d.desc||'Compra');
      const mp=descricao.match(/\((\d+)\s*\/\s*(\d+)\)\s*$/);
      const descricaoLimpa=mp?descricao.replace(/\s*\(\d+\s*\/\s*\d+\)\s*$/,'').trim():descricao;
      const parcela=mp?`${mp[1]}/${mp[2]}`:'—';
      return `<tr><td class="date">${brData(d.dataCompra||d.dataRef)}</td><td>${esc(d.pessoa||'NÃO IDENTIFICADA')}</td><td>${esc(descricaoLimpa||'Compra')}</td><td class="installment">${parcela}</td><td class="money">${gc20Din(d.valor)}</td></tr>`;
    }).join('');
    return `<section class="card"><div class="card-head"><div><small>CARTÃO</small><h2>${esc(cartao)}</h2></div><div class="card-total"><small>TOTAL DO CARTÃO</small><strong>${gc20Din(totalCartao)}</strong></div></div><table><thead><tr><th class="date">DATA</th><th>PESSOA</th><th>DESCRIÇÃO</th><th class="installment">PARCELA</th><th class="money">VALOR</th></tr></thead><tbody>${linhas}</tbody><tfoot><tr><td colspan="4">TOTAL DO CARTÃO · ${esc(cartao)}</td><td class="money">${gc20Din(totalCartao)}</td></tr></tfoot></table></section>`;
  }).join('');
  // A janela é aberta diretamente pelo toque no botão; ao carregar, abre a impressão/PDF sem etapa intermediária.
  const w=window.open('','_blank');
  if(!w)return toast('O navegador bloqueou a janela da fatura. Permita pop-ups para o GestCard e tente novamente.','erro');
  const emitido=new Date().toLocaleString('pt-BR');
  const pessoaTexto=pessoaFiltro==='TODOS'?'TODAS AS PESSOAS':pessoaFiltro;
  w.document.open();
  w.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fatura GestCard · ${esc(periodoTexto)}</title><style>
  @page{size:A4 portrait;margin:11mm}*{box-sizing:border-box}body{font:10px Arial,Helvetica,sans-serif;color:#172033;margin:0;background:#fff}header{border-bottom:2px solid #243b63;padding-bottom:9px;margin-bottom:11px}.brand{font-size:20px;font-weight:900;letter-spacing:-.7px;color:#172b4d}.brand span{color:#3976c8}header h1{font-size:15px;margin:7px 0 3px}header p{margin:2px 0;color:#596579;font-size:8.5px}.summary{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:9px 0 12px}.summary div{border:1px solid #d8deea;border-radius:5px;padding:6px}.summary small{display:block;color:#657189;font-size:7px;font-weight:700}.summary strong{display:block;font-size:12px;margin-top:2px}.card{border:1px solid #cfd6e2;border-radius:6px;margin:0 0 10px;padding:7px;break-inside:auto}.card-head{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #dfe4ec;padding-bottom:6px;margin-bottom:5px;break-after:avoid}.card-head small{font-size:7px;letter-spacing:1px;color:#64748b;font-weight:800}.card-head h2{font-size:12px;margin:2px 0 0}.card-total{text-align:right}.card-total strong{font-size:13px}table{width:100%;border-collapse:collapse;table-layout:fixed}th{font-size:7px;letter-spacing:.3px;color:#58657a;background:#f1f4f8;text-align:left}td,th{padding:5px 5px;border-bottom:1px solid #e5e9f0;vertical-align:top}td{font-size:8.5px;overflow-wrap:anywhere}.date{width:15%;white-space:nowrap}.installment{width:13%;text-align:center;white-space:nowrap}.money{width:19%;text-align:right;white-space:nowrap}tfoot td{font-weight:800;background:#fafbfd;border-bottom:0}.grand{display:flex;justify-content:space-between;align-items:center;background:#172b4d;color:#fff;border-radius:6px;padding:10px 11px;margin-top:10px;break-inside:avoid}.grand span{font-size:9px;font-weight:800;letter-spacing:.4px}.grand strong{font-size:16px}.note{font-size:7.5px;color:#667085;line-height:1.4;margin-top:9px}.card thead{display:table-header-group}tr{break-inside:avoid} @media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  </style></head><body><header><div class="brand">Gest<span>Card</span></div><h1>FATURA DE CONFERÊNCIA</h1><p>Período: ${esc(periodoTexto)}</p><p>Pessoa: ${esc(pessoaTexto)} · Cartões: ${cartoes.map(esc).join(', ')}</p><p>Responsável: ${esc(currentUser.nome||'Usuário')} · Emitida em ${esc(emitido)}</p></header><div class="summary"><div><small>CARTÕES</small><strong>${cartoes.length}</strong></div><div><small>LANÇAMENTOS</small><strong>${compras.length}</strong></div><div><small>TOTAL GERAL</small><strong>${gc20Din(totalGeral)}</strong></div></div>${blocos}<div class="grand"><span>TOTAL GERAL DA FATURA GESTCARD</span><strong>${gc20Din(totalGeral)}</strong></div><p class="note"><strong>IMPORTANTE:</strong> Demonstrativo interno para conferência com a fatura oficial da administradora. Inclui somente compras registradas no GestCard que correspondem aos filtros atuais do Extrato. Não substitui a fatura oficial nem altera os dados do aplicativo.</p><script>window.addEventListener('load',function(){setTimeout(function(){window.focus();window.print();},350);});<\/script></body></html>`);
  w.document.close();
  toast('Fatura aberta para salvar em PDF.','ok');
}
function gc20ExportarPdf(){if(!currentUser)return;const mes=document.getElementById('gc20-mes')?.value||gc20MesAtual(),r=gc20Resumo(mes),w=window.open('','_blank');if(!w)return toast('Permita a abertura de janelas para gerar o PDF.','erro');const rows=[...(db.despesas||[]).filter(x=>String(x.dataRef||x.dataCompra||'').slice(0,7)===mes).map(x=>['Compra',x.dataCompra||'',x.desc||'',x.pessoa||'',Number(x.valor)||0]),...(db.pagamentos||[]).filter(x=>String(x.dataRef||x.data||'').slice(0,7)===mes).map(x=>['Recebimento',x.data||'',x.desc||'',x.pessoa||'',Number(x.valor)||0])];w.document.write(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>GestCard ${mes}</title><style>body{font:12px Arial;padding:24px;color:#111}h1{font-size:20px}table{width:100%;border-collapse:collapse;margin-top:18px}td,th{border:1px solid #bbb;padding:6px;text-align:left}th{background:#eee}.tot{display:flex;gap:24px;margin:16px 0;font-weight:bold}@media print{button{display:none}}
</style><h1>GestCard — Relatório ${formatarMesAno(mes)}</h1><p>Emitido em ${new Date().toLocaleString('pt-BR')} · Usuário ${gc20Esc(currentUser.nome)}</p><div class="tot"><span>Compras: ${gc20Din(r.compras)}</span><span>Recebimentos: ${gc20Din(r.receb)}</span><span>Diferença: ${gc20Din(r.diferenca)}</span></div><table><thead><tr><th>Tipo</th><th>Data</th><th>Descrição</th><th>Pessoa</th><th>Valor</th></tr></thead><tbody>${rows.map(x=>`<tr>${x.map((v,i)=>`<td>${i===4?gc20Din(v):gc20Esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></html>`);w.onload=()=>w.print();w.document.close();}
function gc20RenderPermissoes(){const el=document.getElementById('gc20-permissoes');if(!el)return;if(!ehAdminEfetivo()){el.innerHTML='<p class="helper">Disponível apenas para o administrador confirmado.</p>';return;}const users=ROOT.usuarios||[];el.innerHTML=users.map(u=>{const p=u.gc20Permissoes||{};return `<div class="aj-linha" style="display:block;padding:9px 0"><strong>${gc20Esc(u.nome)} ${u.role==='admin'?'(ADMIN)':''}</strong><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px"><label><input type="checkbox" ${p.cadastrar!==false?'checked':''} onchange="gc20SetPerm('${u.id}','cadastrar',this.checked)"> Cadastrar</label><label><input type="checkbox" ${p.editar!==false?'checked':''} onchange="gc20SetPerm('${u.id}','editar',this.checked)"> Editar</label><label><input type="checkbox" ${p.excluir!==false?'checked':''} onchange="gc20SetPerm('${u.id}','excluir',this.checked)"> Excluir</label><label><input type="checkbox" ${p.receber!==false?'checked':''} onchange="gc20SetPerm('${u.id}','receber',this.checked)"> Receber</label></div></div>`;}).join('')||'<p class="helper">Nenhum usuário local cadastrado.</p>';}
function gc20SetPerm(uid,k,v){const u=ROOT.usuarios.find(x=>String(x.id)===String(uid));if(!u)return;u.gc20Permissoes=u.gc20Permissoes||{};u.gc20Permissoes[k]=v;gravarRoot();toast('Permissão local atualizada.');}
function gc20Pode(acao){if(!currentUser||currentUser.role==='admin')return true;const u=ROOT.usuarios.find(x=>x.id===currentUser.id),p=u&&u.gc20Permissoes;if(!p||p[acao]===undefined)return true;return p[acao]===true;}
const gc20SalvarCompraOriginal=salvarCompra;salvarCompra=function(){if(!gc20Pode('cadastrar'))return toast('Seu perfil não permite cadastrar compras.','erro');return gc20SalvarCompraOriginal.apply(this,arguments);};
const gc20SalvarEdicaoOriginal=salvarEdicaoModal;salvarEdicaoModal=function(){if(!gc20Pode('editar'))return toast('Seu perfil não permite editar lançamentos.','erro');return gc20SalvarEdicaoOriginal.apply(this,arguments);};
const gc20RegistrarBaixaOriginal=registrarBaixa; registrarBaixa=function(){if(!gc20Pode('receber'))return toast('Seu perfil não permite registrar recebimentos.','erro');return gc20RegistrarBaixaOriginal.apply(this,arguments);};
const gc20RegistrarAcordoOriginal=registrarEmprestimo; registrarEmprestimo=function(){if(!gc20Pode('cadastrar'))return toast('Seu perfil não permite cadastrar acordos.','erro');return gc20RegistrarAcordoOriginal.apply(this,arguments);};
const gc20MarcarAcordoOriginal=marcarAcordoPago; marcarAcordoPago=function(){if(!gc20Pode('receber'))return toast('Seu perfil não permite registrar recebimentos.','erro');return gc20MarcarAcordoOriginal.apply(this,arguments);};
const gc20ExcluirCheck=excluirLançamentoModal;excluirLançamentoModal=function(){if(!gc20Pode('excluir'))return toast('Seu perfil não permite excluir lançamentos.','erro');return gc20ExcluirCheck.apply(this,arguments);};
function gc20Diagnosticar(){const el=document.getElementById('gc20-diagnostico');if(!el)return;const checks=[];checks.push(['Banco local',!!localStorage.getItem(DB_NOME)]);checks.push(['Formato v4',ROOT.versao==='v4']);checks.push(['Schema atualizado',ROOT.schema===SCHEMA_ATUAL]);checks.push(['Listas principais',Array.isArray(db.despesas)&&Array.isArray(db.pagamentos)]);checks.push(['Lixeira disponível',Array.isArray(db.gc20Lixeira)]);checks.push(['Fechamentos disponíveis',Array.isArray(db.gc20Fechamentos)]);checks.push(['IndexedDB',!!window.indexedDB]);checks.push(['Service Worker',!!navigator.serviceWorker]);checks.push(['Conexão com internet',navigator.onLine]);checks.push(['Nuvem configurada',!!urlNuvem()]);const bytes=new Blob([JSON.stringify(ROOT)]).size;el.innerHTML=`<strong>Diagnóstico local — ${new Date().toLocaleString('pt-BR')}</strong><br>${checks.map(x=>`${x[1]?'✓':'⚠'} ${gc20Esc(x[0])}`).join('<br>')}<br><br>Usuário: ${gc20Esc(currentUser?.nome)}<br>Compras: ${db.despesas.length} · Recebimentos: ${db.pagamentos.length}<br>Itens na lixeira: ${db.gc20Lixeira.length}<br>Fechamentos: ${db.gc20Fechamentos.length}<br>Tamanho aproximado do banco: ${(bytes/1024).toFixed(1)} KB<br>Última sincronização local: ${gc20Esc(localStorage.getItem('gc_ultima_verificacao')?new Date(Number(localStorage.getItem('gc_ultima_verificacao'))).toLocaleString('pt-BR'):'não identificada')}<p class="helper">Este diagnóstico verifica o aparelho e a configuração visível. Não comprova a integridade do servidor Google nem a sincronização de outro dispositivo.</p>`;}
// Atualiza os módulos quando o usuário abre Ajustes e depois do login.
const gc20MudarTelaOriginal=mudarTela;mudarTela=function(id,titulo){const r=gc20MudarTelaOriginal.apply(this,arguments);if(id==='config')setTimeout(()=>{gc20Init();if(typeof gc209RenderAnalise==='function')gc209RenderAnalise();},0);return r;};


    function gc210SalvarPixSilencioso(){const el=document.getElementById('gc210-ticket-pix-text');if(!el)return;try{localStorage.setItem('gc210_ticket_pix_text',el.value||'');}catch(e){}}
    function gc210SalvarPixTexto(){const el=document.getElementById('gc210-ticket-pix-text');if(!el)return;try{localStorage.setItem('gc210_ticket_pix_text',el.value||'');toast('Mensagem salva neste aparelho.');}catch(e){alert('Não foi possível salvar localmente neste aparelho.');}}
    function gc210LimparPixTexto(){const el=document.getElementById('gc210-ticket-pix-text');if(el){el.value='';localStorage.removeItem('gc210_ticket_pix_text');toast('Mensagem Pix removida.');}}
    (function gc210CarregarPixTexto(){const el=document.getElementById('gc210-ticket-pix-text');if(el)el.value=localStorage.getItem('gc210_ticket_pix_text')||'';})();

    function gc209RenderAnalise(){
      const el=document.getElementById('gc209-analise-content');
      if(!el||!db||!Array.isArray(db.despesas))return;
      const n=Math.max(3,Math.min(12,parseInt(document.getElementById('gc209-analise-periodo')?.value||6)));
      const now=new Date(), meses=[];
      for(let i=n-1;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);meses.push(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`)}
      const despesas=(db.despesas||[]).filter(d=>meses.includes(d.dataRef||String(d.dataCompra||d.data||'').slice(0,7))&&getValorAjustadoEmprestimo(d)>0);
      const pagamentos=(db.pagamentos||[]).filter(p=>meses.includes(p.dataRef||String(p.data||'').slice(0,7)));
      const soma=arr=>arr.reduce((a,d)=>a+getValorAjustadoEmprestimo(d),0);
      const total=soma(despesas), recebido=pagamentos.reduce((a,p)=>a+(Number(p.valor)||0),0), media=total/n;
      const hist=meses.map(m=>({m,v:soma(despesas.filter(d=>(d.dataRef||String(d.dataCompra||d.data||'').slice(0,7))===m))}));
      const cats={};despesas.forEach(d=>{const c=d.categoria||'Sem categoria';cats[c]=(cats[c]||0)+getValorAjustadoEmprestimo(d)});
      const ranking=Object.entries(cats).sort((a,b)=>b[1]-a[1]), top=ranking.slice(0,5);
      const short=m=>{const [y,mo]=m.split('-');return ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'][+mo-1]+'/'+y.slice(-2)};
      const money=v=>brl(v);
      if(!despesas.length){el.innerHTML=`<div class="gc214-empty"><span class="material-icons-outlined">insights</span><strong>Sem dados suficientes neste período</strong><span>Assim que houver compras registradas, os gráficos e indicadores serão atualizados automaticamente.</span></div>`;return;}
      const max=Math.max(1,...hist.map(x=>x.v)), W=640,H=190, pad=24;
      const pts=hist.map((x,i)=>({x:pad+(hist.length===1?0:i*(W-pad*2)/(hist.length-1)),y:H-34-(x.v/max)*(H-68),...x}));
      const poly=pts.map(p=>`${p.x},${p.y}`).join(' ');
      const area=`${pad},${H-34} ${poly} ${W-pad},${H-34}`;
      const trend=hist.length>1?hist[hist.length-1].v-hist[hist.length-2].v:0;
      const prev=hist.length>1?hist[hist.length-2].v:0;
      const trendText=prev>0?(trend>0?`+${((trend/prev)*100).toFixed(1)}%`:`${((trend/prev)*100).toFixed(1)}%`):'—';
      const share=ranking.length?ranking[0][1]/total*100:0;
      const insights=[];
      if(ranking.length){insights.push(`<b>${escHtml(ranking[0][0])}</b> concentra ${share.toFixed(1)}% dos gastos (${money(ranking[0][1])}).`);if(share>=40)insights.push('Há forte concentração nesta categoria. Vale revisar recorrências e compras que podem ser adiadas ou substituídas.');}
      if(prev>0&&hist[hist.length-1].v>prev*1.15)insights.push(`Os gastos do mês atual estão ${trendText} em relação ao mês anterior. Confira se houve compra excepcional ou aumento recorrente.`);
      else if(prev>0&&hist[hist.length-1].v<prev*.85)insights.push(`Os gastos do mês atual caíram ${Math.abs((trend/prev)*100).toFixed(1)}% em relação ao mês anterior. Identifique quais categorias contribuíram.`);
      else insights.push('Compare os meses seguintes para identificar tendências antes de alterar seu planejamento.');
      const bars=top.map(([c,v])=>`<div class="gc214-category"><div class="gc214-category-head"><span>${escHtml(c)}</span><strong>${money(v)} <small>${(v/total*100).toFixed(1)}%</small></strong></div><div class="gc214-track"><i style="width:${Math.max(1,v/Math.max(1,top[0][1])*100)}%"></i></div></div>`).join('');
      el.innerHTML=`
        <div class="gc214-kpis">
          <div class="gc214-kpi"><span>GASTOS NO PERÍODO</span><strong>${money(total)}</strong><small>${despesas.length} lançamentos</small></div>
          <div class="gc214-kpi"><span>MÉDIA MENSAL</span><strong>${money(media)}</strong><small>em ${n} meses</small></div>
          <div class="gc214-kpi"><span>RECEBIMENTOS</span><strong>${money(recebido)}</strong><small>registros no período</small></div>
          <div class="gc214-kpi"><span>VARIAÇÃO MENSAL</span><strong class="${trend>0?'is-up':trend<0?'is-down':''}">${trendText}</strong><small>vs. mês anterior</small></div>
        </div>
        <div class="gc214-panel"><div class="gc214-panel-title"><div><span class="gc214-eyebrow">COMPORTAMENTO</span><h4>Evolução dos gastos</h4></div><span class="gc214-chip">${n} meses</span></div>
          <div class="gc214-chart-wrap"><svg class="gc214-linechart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução mensal dos gastos"><defs><linearGradient id="gc214-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="var(--primary)" stop-opacity=".28"/><stop offset="100%" stop-color="var(--primary)" stop-opacity="0"/></linearGradient></defs><line x1="${pad}" y1="${H-34}" x2="${W-pad}" y2="${H-34}" stroke="var(--border)"/><polygon points="${area}" fill="url(#gc214-area)"/><polyline points="${poly}" fill="none" stroke="var(--primary)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="3"><title>${short(p.m)}: ${money(p.v)}</title></circle>`).join('')}${pts.map(p=>`<text x="${p.x}" y="${H-9}" text-anchor="middle" fill="var(--text-light)" font-size="13">${short(p.m)}</text>`).join('')}</svg></div>
          <div class="gc214-chart-foot"><span>Menor mês: <b>${money(Math.min(...hist.map(x=>x.v)))}</b></span><span>Maior mês: <b>${money(max)}</b></span></div>
        </div>
        <div class="gc214-panel"><div class="gc214-panel-title"><div><span class="gc214-eyebrow">ONDE ESTÁ O DINHEIRO</span><h4>Gastos por categoria</h4></div><span class="gc214-chip">${ranking.length} categorias</span></div>${bars||'<p class="helper">Sem categorias para comparar.</p>'}</div>
        <div class="gc214-insights"><div class="gc214-panel-title"><div><span class="gc214-eyebrow">LEITURA DOS DADOS</span><h4>O que merece atenção</h4></div><span class="material-icons-outlined">tips_and_updates</span></div>${insights.map((x,i)=>`<div class="gc214-insight"><span>${i+1}</span><p>${x}</p></div>`).join('')}</div>
        <p class="gc214-footnote">Análise somente de leitura. Os valores são calculados dos lançamentos já existentes e não alteram compras, recebimentos ou saldos.</p>`;
    }

    

    </script>

<script>
/* GestCard 2.1.5 — painel analítico vivo. Somente leitura: usa os registros atuais. */
(function(){
  const money=v=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(Number(v)||0);
  const monthKey=d=>String(d||'').slice(0,7);
  const shift=(date,n)=>{const x=new Date(date.getFullYear(),date.getMonth()+n,1);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}`;};
  const label=key=>{const [y,m]=key.split('-').map(Number);return ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][m-1]||'';};
  window.gc215AlternarVisibilidade=function(){
    const box=document.getElementById('gc215-intel-content'),btn=document.getElementById('gc215-toggle');
    if(!box||!btn)return; const oculto=box.hidden; box.hidden=!oculto;
    const icon=btn.querySelector('.material-icons-outlined'); if(icon)icon.textContent=oculto?'visibility_off':'visibility';
    btn.setAttribute('aria-label',oculto?'Ocultar gestão em tempo real':'Mostrar gestão em tempo real'); btn.title=oculto?'Ocultar gestão em tempo real':'Mostrar gestão em tempo real';
  };
  window.gc215RenderInteligencia=function(){
    const host=document.getElementById('gc215-chart'); if(!host || typeof db==='undefined' || !db) return;
    let despesas=[]; try{despesas=typeof obterDespesasPermitidas==='function'?obterDespesasPermitidas():(db.despesas||[]);}catch(e){despesas=db.despesas||[];}
    const hoje=new Date(), periodEl=document.getElementById('gc215-filter-period'), catEl=document.getElementById('gc215-filter-category'), personEl=document.getElementById('gc215-filter-person');
    const period=periodEl?Number(periodEl.value||6):6;
    const selected=el=>el?Array.from(el.selectedOptions||[]).map(o=>o.value).filter(v=>v!=='TODAS'):[];
    const fill=(el,values)=>{if(!el)return;const keep=selected(el),all=keep.length===0;const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');el.innerHTML=['<option value="TODAS">TODAS</option>',...values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`)].join('');Array.from(el.options).forEach(o=>{o.selected=o.value==='TODAS'?all:keep.includes(o.value);});};
    fill(catEl,[...new Set(despesas.map(d=>String(d.categoria||'Sem categoria')))].sort((a,b)=>a.localeCompare(b,'pt-BR')));
    fill(personEl,[...new Set(despesas.map(d=>String(d.pessoa||'Sem pessoa')))].sort((a,b)=>a.localeCompare(b,'pt-BR')));
    const cats=selected(catEl),people=selected(personEl),meses=period===0?[]:Array.from({length:period},(_,i)=>shift(hoje,-period+1+i));
    const filtered=despesas.filter(d=>{const m=monthKey(d.dataRef||d.dataCompra||d.data),c=String(d.categoria||'Sem categoria'),p=String(d.pessoa||'Sem pessoa');return (!period||meses.includes(m))&&(!cats.length||cats.includes(c))&&(!people.length||people.includes(p));});
    const keys=period?meses:[...new Set(filtered.map(d=>monthKey(d.dataRef||d.dataCompra||d.data)).filter(Boolean))].sort();
    const serie=keys.map(m=>({m,v:filtered.filter(d=>monthKey(d.dataRef||d.dataCompra||d.data)===m).reduce((a,d)=>a+(typeof getValorAjustadoEmprestimo==='function'?getValorAjustadoEmprestimo(d):(Number(d.valor)||0)),0)}));
    const total=serie.reduce((a,x)=>a+x.v,0),max=Math.max(1,...serie.map(x=>x.v));
    const moneyShort=v=>v>=10000?'R$'+(v/1000).toFixed(0)+'k':v>=1000?'R$'+(v/1000).toFixed(1).replace('.',',')+'k':v>0?'R$'+Math.round(v):'—';
    host.innerHTML=serie.length?`<div class="gc215-bars">${serie.map(x=>`<div class="gc215-bar-col ${x.m===shift(hoje,0)?'current':''}" title="${label(x.m)}: ${money(x.v)}"><span class="gc215-bar-value">${moneyShort(x.v)}</span><span class="gc215-bar-track"><i class="gc215-bar-fill" style="height:${x.v?Math.max(5,x.v/max*100):3}%"></i></span><span class="gc215-bar-month">${label(x.m)}</span></div>`).join('')}</div>`:'<div class="gc215-empty">SEM LANÇAMENTOS PARA OS FILTROS SELECIONADOS</div>';
    const totalEl=document.getElementById('gc215-total-periodo'); if(totalEl)totalEl.textContent=money(total);
    const catTotals={};filtered.forEach(d=>{const c=d.categoria||'Sem categoria';catTotals[c]=(catTotals[c]||0)+(typeof getValorAjustadoEmprestimo==='function'?getValorAjustadoEmprestimo(d):(Number(d.valor)||0));});
    const top=Object.entries(catTotals).sort((a,b)=>b[1]-a[1])[0],topName=document.getElementById('gc215-top-category'),topValue=document.getElementById('gc215-top-category-value'),avg=document.getElementById('gc215-average');
    if(topName)topName.textContent=top?top[0]:'Sem lançamentos'; if(topValue)topValue.textContent=top?money(top[1])+' no período':'—'; if(avg)avg.textContent=money(total/Math.max(1,keys.length));
    const note=document.querySelector('#gc215-insight-note span:last-child'); if(note){if(!filtered.length)note.textContent='Não há lançamentos para a combinação de filtros selecionada.';else if(top)note.textContent=`${top[0]} concentra ${total?Math.round(top[1]/total*100):0}% dos gastos exibidos. Use esse dado como ponto de partida para revisar seu orçamento.`;else note.textContent='Seus indicadores estão atualizados com os lançamentos disponíveis.';}
  };
  window.gc215AbrirAnalise=function(){if(typeof abrirAjuste==='function')abrirAjuste();setTimeout(()=>{const c=document.getElementById('gc209-analise-card');if(c){c.classList.add('open');c.scrollIntoView({behavior:'smooth',block:'start'});if(typeof gc209RenderAnalise==='function')gc209RenderAnalise();}},180);};
  if(typeof window.atualizarSaldos==='function'){
    const original=window.atualizarSaldos;
    window.atualizarSaldos=function(){const r=original.apply(this,arguments);try{window.gc215RenderInteligencia();}catch(e){}return r;};
  }
  document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>window.gc215RenderInteligencia(),250));
  const oldAtualizar=window.atualizarTelaAtual;
  if(typeof oldAtualizar==='function')window.atualizarTelaAtual=function(){const r=oldAtualizar.apply(this,arguments);try{window.gc215RenderInteligencia();}catch(e){}return r;};
})();
</script>


<script>
/* GestCard 3.1 Executive — transforma as categorias atuais do Ajuste em navegação por painéis.
   Reaproveita os elementos originais, IDs e handlers; não recria nem altera dados. */
(function(){
  function montarAjustesExecutive(){
    const root=document.getElementById('tela-config');
    if(!root || root.dataset.gc31Ready==='1') return;
    const original=Array.from(root.children), groups=[]; let labels=[], items=[];
    const flush=()=>{if(items.length){const visible=(labels.filter(Boolean).slice(-1)[0]||'Ferramentas').replace(/^[^\p{L}\p{N}]+/u,'').trim();groups.push({title:visible||'Ferramentas',context:labels.length>1?labels[0]:'',items:items.slice()});} labels=[];items=[];};
    original.forEach(el=>{
      if(el.classList && el.classList.contains('section-label')){if(items.length)flush();const t=(el.textContent||'').replace(/\s+/g,' ').trim();if(t)labels.push(t);el.remove();}
      else items.push(el);
    });
    flush();
    if(!groups.length) return;
    const home=document.createElement('section');home.className='gc31-settings-home';
    home.innerHTML='<div class="gc31-home-head"><strong>Central de Ajustes</strong><small>Escolha uma área</small></div><div class="gc31-category-grid" role="tablist" aria-label="Categorias de ajustes"></div>';
    const grid=home.querySelector('.gc31-category-grid');
    const panels=document.createElement('div');panels.className='gc31-panels';
    const icons=[
      ['auditoria','verified_user'],['histórico','history'],['gestão avançada','dashboard'],['gestão financeira','account_balance_wallet'],['relatórios','summarize'],['administração','admin_panel_settings'],['perfil','manage_accounts'],['cadastros','folder_shared'],['ferramentas','build'],['nuvem','cloud_sync'],['personalização','tune'],['inteligência','insights']
    ];
    const pickIcon=t=>{const x=t.toLocaleLowerCase('pt-BR');for(const [k,v] of icons)if(x.includes(k))return v;return 'settings';};
    groups.forEach((g,i)=>{
      const id='gc31-panel-'+i, icon=pickIcon(g.title+' '+g.context);
      const btn=document.createElement('button');btn.type='button';btn.className='gc31-category'+(i===0?' active':'');btn.setAttribute('role','tab');btn.setAttribute('aria-selected',i===0?'true':'false');btn.setAttribute('aria-controls',id);
      btn.innerHTML=`<span class="gc31-category-icon"><span class="material-icons-outlined">${icon}</span></span><span class="gc31-category-label"></span><span class="gc31-category-count">${g.items.filter(x=>x.classList&&x.classList.contains('acc-card')).length} ferramentas</span>`;
      btn.querySelector('.gc31-category-label').textContent=g.title;btn.addEventListener('click',()=>ativar(i));grid.appendChild(btn);
      const panel=document.createElement('section');panel.id=id;panel.className='gc31-category-panel'+(i===0?' active':'');panel.setAttribute('role','tabpanel');
      const head=document.createElement('div');head.className='gc31-panel-head';head.innerHTML=`<span class="gc31-panel-icon"><span class="material-icons-outlined">${icon}</span></span><span><strong></strong><small></small></span>`;
      head.querySelector('strong').textContent=g.title;head.querySelector('small').textContent='Ferramentas desta categoria';panel.appendChild(head);
      g.items.forEach(el=>panel.appendChild(el));panels.appendChild(panel);
    });
    function ativar(index){grid.querySelectorAll('.gc31-category').forEach((b,j)=>{const on=j===index;b.classList.toggle('active',on);b.setAttribute('aria-selected',on?'true':'false');});panels.querySelectorAll('.gc31-category-panel').forEach((p,j)=>p.classList.toggle('active',j===index));}
    root.insertBefore(panels,root.firstChild);root.insertBefore(home,panels);root.dataset.gc31Ready='1';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montarAjustesExecutive,{once:true});else montarAjustesExecutive();
  setTimeout(montarAjustesExecutive,500);
})();
</script>

</body>
</html>
