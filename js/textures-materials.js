function createConductiveFloorTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#1d4e5f';
      ctx.fillRect(0, 0, 512, 512);

      for (let i = 0; i < 3500; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(6, 18, 28, 0.35)';
        ctx.fillRect(x, y, 2, 2);
      }

      ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
      ctx.lineWidth = 3;
      ctx.strokeRect(1.5, 1.5, 509, 509);

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(6, 6);
      return tex;
    }

    function createMonitorTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#050a14';
      ctx.fillRect(0, 0, 512, 320);

      ctx.strokeStyle = 'rgba(30, 58, 138, 0.35)';
      ctx.lineWidth = 1;
      for (let x = 0; x < 512; x += 32) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 320); ctx.stroke();
      }
      for (let y = 0; y < 320; y += 32) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
      }

      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 10; x < 340; x += 2) {
        let y = 65;
        const mod = x % 85;
        if (mod === 30) y = 22;
        else if (mod === 34) y = 92;
        else if (mod === 38) y = 55;
        else if (mod > 50 && mod < 62) y = 52;
        if (x === 10) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 10; x < 340; x += 2) {
        const y = 155 - Math.abs(Math.sin(x * 0.045)) * 32;
        if (x === 10) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 10; x < 340; x += 2) {
        const mod = x % 95;
        const y = mod < 45 ? 255 : 210;
        if (x === 10) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.font = 'bold 34px monospace';
      ctx.fillStyle = '#22c55e';
      ctx.fillText('HR 72', 360, 68);

      ctx.fillStyle = '#38bdf8';
      ctx.fillText('SpO2 99%', 355, 155);

      ctx.fillStyle = '#facc15';
      ctx.fillText('EtCO2 38', 355, 245);

      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('BP 118/76', 355, 295);

      return new THREE.CanvasTexture(canvas);
    }

    function createEndoscopyScreenTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 300;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, 512, 300);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(45, 15);
      ctx.lineTo(395, 15);
      ctx.lineTo(420, 40);
      ctx.lineTo(420, 260);
      ctx.lineTo(395, 285);
      ctx.lineTo(45, 285);
      ctx.lineTo(20, 260);
      ctx.lineTo(20, 40);
      ctx.closePath();
      ctx.clip();

      const grad = ctx.createRadialGradient(250, 120, 15, 220, 150, 230);
      grad.addColorStop(0, '#fbcfe8');
      grad.addColorStop(0.28, '#f43f5e');
      grad.addColorStop(0.68, '#be123c');
      grad.addColorStop(1, '#4c0519');
      ctx.fillStyle = grad;
      ctx.fillRect(20, 15, 400, 270);

      ctx.strokeStyle = 'rgba(255, 228, 230, 0.32)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(210, 145, 85, 0.2, 2.5);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.ellipse(260, 105, 16, 8, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('HD-ENDO', 432, 42);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('1080P', 432, 62);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('LED 85%', 432, 95);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText('WB: OK', 432, 120);

      return new THREE.CanvasTexture(canvas);
    }

    function createPacsScanTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 380;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, 512, 380);

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, 492, 360);

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(210, 195, 125, 105, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#cbd5e1';
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(210, 275, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(210, 195, 95, -Math.PI * 0.75 + i * 0.14, -Math.PI * 0.25 + i * 0.14);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 14px monospace';
      ctx.fillText('DICOM / PACS VIEWER', 345, 45);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '12px monospace';
      ctx.fillText('SERIES: CT-OR-04', 345, 75);
      ctx.fillText('SLICE: 118/240', 345, 98);
      ctx.fillText('WW: 1500 WL: -500', 345, 121);
      ctx.fillStyle = '#4ade80';
      ctx.fillText('STATUS: VERIFIED', 345, 155);

      return new THREE.CanvasTexture(canvas);
    }

    function createEndoUnitPanelTexture(isLightSource) {
      const canvas = document.createElement('canvas');
      canvas.width = 420;
      canvas.height = 110;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, 420, 110);

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(14, 14, 392, 82);

      if (isLightSource) {
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.arc(62, 55, 26, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.arc(62, 55, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(115, 42, 140, 10);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(115, 62, 110, 8);
      } else {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(58, 55, 22, 0, Math.PI * 2);
        ctx.fill();

        for (let row = 0; row < 2; row++) {
          for (let col = 0; col < 4; col++) {
            ctx.fillStyle = (row === 0 && col === 0) ? '#38bdf8' : '#64748b';
            ctx.fillRect(112 + col * 48, 32 + row * 28, 36, 18);
          }
        }
      }

      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(374, 55, 9, 0, Math.PI * 2);
      ctx.fill();

      return new THREE.CanvasTexture(canvas);
    }

    function createControlPanelTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 360;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 512, 360);

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, 488, 336);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('OR ENVIRONMENTAL & IPS MONITOR', 32, 52);

      const cards = [
        { title: 'TEMP', val: '21.0 C', col: '#38bdf8', x: 32, y: 80 },
        { title: 'HUMIDITY', val: '48 %', col: '#2dd4bf', x: 268, y: 80 },
        { title: 'PRESSURE', val: '+12 Pa', col: '#4ade80', x: 32, y: 195 },
        { title: 'IPS / LIM', val: 'NORMAL', col: '#a78bfa', x: 268, y: 195 }
      ];

      cards.forEach(c => {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(c.x, c.y, 212, 92);
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(c.title, c.x + 14, c.y + 28);
        ctx.fillStyle = c.col;
        ctx.font = 'bold 26px monospace';
        ctx.fillText(c.val, c.x + 14, c.y + 68);
      });

      return new THREE.CanvasTexture(canvas);
    }

    // نسيج الواجهة الأمامية لجهاز الكي الجراحي Schuco 120 (شاشة CUT الصفراء 006 وشاشة ENDO الزرقاء 012)
    function createSchuco120PanelTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 170;
      const ctx = canvas.getContext('2d');

      // خلفية الواجهة البيضاء
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 512, 170);

      // إطار سفلي رمادي خفيف
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, 504, 162);

      // اسم الجهاز Schuco 120
      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('Schuco 120', 18, 28);

      // شاشة CUT الصفراء (006)
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(18, 38, 92, 62);
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 2;
      ctx.strokeRect(18, 38, 92, 62);

      ctx.fillStyle = '#854d0e';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('CUT', 24, 52);

      ctx.fillStyle = '#15803d';
      ctx.font = 'bold 28px monospace';
      ctx.fillText('006', 32, 86);

      // شاشة ENDO الزرقاء (012)
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(122, 38, 92, 62);
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 2;
      ctx.strokeRect(122, 38, 92, 62);

      ctx.fillStyle = '#dbeafe';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('ENDO', 128, 52);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 26px monospace';
      ctx.fillText('012', 136, 86);

      // أزرار الأنماط الوسطية (أصفر، أزرق، أزرق)
      const modeBtnCols = ['#facc15', '#3b82f6', '#2563eb'];
      modeBtnCols.forEach((col, i) => {
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.arc(244 + i * 28, 24, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = col;
        ctx.fillRect(234 + i * 28, 36, 20, 26);
      });

      // شعار Schuco الدائري على اليمين
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(365, 55, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 20px serif';
      ctx.fillText('S', 359, 62);
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Schuco', 343, 94);

      // منافذ التوصيل السفلية (أبيض، أزرق، أحمر/أزرق)
      const portColors = ['#94a3b8', '#2563eb', '#dc2626'];
      portColors.forEach((pCol, idx) => {
        ctx.fillStyle = pCol;
        ctx.beginPath();
        ctx.arc(245 + idx * 46, 134, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      return new THREE.CanvasTexture(canvas);
    }

    const screenTextures = {
      vitals: createMonitorTexture(),
      endo: createEndoscopyScreenTexture(),
      pacs: createPacsScanTexture()
    };

    const dynamicScreenMaterials = [];

    const materials = {
      floor: new THREE.MeshStandardMaterial({
        map: createConductiveFloorTexture(),
        roughness: 0.42,
        metalness: 0.12
      }),
      wall: new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        roughness: 0.55,
        metalness: 0.08
      }),
      wallAccent: new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        roughness: 0.5,
        metalness: 0.12
      }),
      ceiling: new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.4,
        metalness: 0.1
      }),
      stainlessSteel: new THREE.MeshStandardMaterial({
        color: 0xd1d5db,
        roughness: 0.25,
        metalness: 0.85
      }),
      chrome: new THREE.MeshStandardMaterial({
        color: 0xf1f5f9,
        roughness: 0.15,
        metalness: 0.95
      }),
      medicalWhite: new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.35,
        metalness: 0.1
      }),
      medicalBlue: new THREE.MeshStandardMaterial({
        color: 0x0284c7,
        roughness: 0.4,
        metalness: 0.15
      }),
      sterileDrape: new THREE.MeshStandardMaterial({
        color: 0x0d9488,
        roughness: 0.75,
        metalness: 0.02
      }),
      blackPad: new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.5,
        metalness: 0.1
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.35,
        roughness: 0.1,
        metalness: 0.1
      }),
      lightGlow: new THREE.MeshBasicMaterial({
        color: 0xffffff
      }),
      hepaGlow: new THREE.MeshBasicMaterial({
        color: 0xe0f2fe
      }),
      monitorScreen: new THREE.MeshBasicMaterial({
        map: screenTextures.vitals
      }),
      controlPanelScreen: new THREE.MeshBasicMaterial({
        map: createControlPanelTexture()
      })
    };
    dynamicScreenMaterials.push(materials.monitorScreen);

    /**
     * ============================================================================
     * 4. بناء المجسمات الهندسية لكل عناصر غرفة العمليات (3D Procedural Modeling)
     * ============================================================================
     */
    const interactiveGroups = {};
    let patientGroup = null;
    let zonesOverlayGroup = null;
    let servicesOverlayGroup = null;
    const roomWidth = 6.2;
    const roomDepth = 6.2;
    const roomHeight = 3.35;