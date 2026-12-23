function buildRoomArchitecture() {
      const group = new THREE.Group();
      group.name = 'floor_walls';

      const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(roomWidth, 0.1, roomDepth), materials.floor);
      floorMesh.position.y = -0.05;
      floorMesh.receiveShadow = true;
      group.add(floorMesh);

      const zoneBorderMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const borderThickness = 0.035;
      const zoneSize = 3.0;
      [
        [0, 0.003, -zoneSize / 2, zoneSize, 0.004, borderThickness],
        [0, 0.003,  zoneSize / 2, zoneSize, 0.004, borderThickness],
        [-zoneSize / 2, 0.003, 0, borderThickness, 0.004, zoneSize],
        [ zoneSize / 2, 0.003, 0, borderThickness, 0.004, zoneSize]
      ].forEach(([x, y, z, w, h, d]) => {
        const line = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), zoneBorderMat);
        line.position.set(x, y, z);
        group.add(line);
      });

      const backWall = new THREE.Mesh(new THREE.BoxGeometry(roomWidth, roomHeight, 0.12), materials.wall);
      backWall.position.set(0, roomHeight / 2, -roomDepth / 2);
      backWall.receiveShadow = true;
      group.add(backWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, roomHeight, roomDepth), materials.wall);
      rightWall.position.set(roomWidth / 2, roomHeight / 2, 0);
      rightWall.receiveShadow = true;
      group.add(rightWall);

      const cornerTrimMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.35, metalness: 0.6 });
      const backRightCornerTrim = new THREE.Mesh(new THREE.BoxGeometry(0.04, roomHeight, 0.04), cornerTrimMat);
      backRightCornerTrim.position.set(roomWidth / 2 - 0.06, roomHeight / 2, -roomDepth / 2 + 0.06);
      group.add(backRightCornerTrim);

      const dadoBack = new THREE.Mesh(new THREE.BoxGeometry(roomWidth, 0.025, 0.015), cornerTrimMat);
      dadoBack.position.set(0, 1.1, -roomDepth / 2 + 0.065);
      group.add(dadoBack);

      const dadoRight = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.025, roomDepth), cornerTrimMat);
      dadoRight.position.set(roomWidth / 2 - 0.065, 1.1, 0);
      group.add(dadoRight);

      const lowWallH = 0.45;
      const leftLowWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, lowWallH, roomDepth), materials.wallAccent);
      leftLowWall.position.set(-roomWidth / 2, lowWallH / 2, 0);
      leftLowWall.receiveShadow = true;
      group.add(leftLowWall);

      const frontLowWall = new THREE.Mesh(new THREE.BoxGeometry(roomWidth, lowWallH, 0.12), materials.wallAccent);
      frontLowWall.position.set(0, lowWallH / 2, roomDepth / 2);
      frontLowWall.receiveShadow = true;
      group.add(frontLowWall);

      const skirtMat = new THREE.MeshStandardMaterial({ color: 0x0f2942, roughness: 0.35, metalness: 0.15 });
      const coveCapMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.4 });

      const coveRadius = 0.11;
      const coveGeoX = new THREE.CylinderGeometry(coveRadius, coveRadius, roomWidth - 0.12, 16, 1, false, 0, Math.PI / 2);
      coveGeoX.rotateZ(Math.PI / 2);

      const coveGeoZ = new THREE.CylinderGeometry(coveRadius, coveRadius, roomDepth - 0.12, 16, 1, false, 0, Math.PI / 2);
      coveGeoZ.rotateX(Math.PI / 2);

      const skirtBack = new THREE.Mesh(new THREE.BoxGeometry(roomWidth, 0.15, 0.02), skirtMat);
      skirtBack.position.set(0, 0.075, -roomDepth / 2 + 0.065);
      group.add(skirtBack);
      const coveBack = new THREE.Mesh(coveGeoX, skirtMat);
      coveBack.rotation.y = Math.PI;
      coveBack.position.set(0, 0.002, -roomDepth / 2 + 0.065);
      group.add(coveBack);
      const capBack = new THREE.Mesh(new THREE.BoxGeometry(roomWidth, 0.012, 0.025), coveCapMat);
      capBack.position.set(0, 0.152, -roomDepth / 2 + 0.068);
      group.add(capBack);

      const skirtRight = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.15, roomDepth), skirtMat);
      skirtRight.position.set(roomWidth / 2 - 0.065, 0.075, 0);
      group.add(skirtRight);
      const coveRight = new THREE.Mesh(coveGeoZ, skirtMat);
      coveRight.rotation.y = Math.PI / 2;
      coveRight.position.set(roomWidth / 2 - 0.065, 0.002, 0);
      group.add(coveRight);
      const capRight = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.012, roomDepth), coveCapMat);
      capRight.position.set(roomWidth / 2 - 0.068, 0.152, 0);
      group.add(capRight);

      const skirtLeft = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.15, roomDepth), skirtMat);
      skirtLeft.position.set(-roomWidth / 2 + 0.065, 0.075, 0);
      group.add(skirtLeft);
      const coveLeft = new THREE.Mesh(coveGeoZ, skirtMat);
      coveLeft.rotation.y = -Math.PI / 2;
      coveLeft.position.set(-roomWidth / 2 + 0.065, 0.002, 0);
      group.add(coveLeft);
      const capLeft = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.012, roomDepth), coveCapMat);
      capLeft.position.set(-roomWidth / 2 + 0.068, 0.152, 0);
      group.add(capLeft);

      const skirtFront = new THREE.Mesh(new THREE.BoxGeometry(roomWidth, 0.15, 0.02), skirtMat);
      skirtFront.position.set(0, 0.075, roomDepth / 2 - 0.065);
      group.add(skirtFront);
      const coveFront = new THREE.Mesh(coveGeoX, skirtMat);
      coveFront.position.set(0, 0.002, roomDepth / 2 - 0.065);
      group.add(coveFront);
      const capFront = new THREE.Mesh(new THREE.BoxGeometry(roomWidth, 0.012, 0.025), coveCapMat);
      capFront.position.set(0, 0.152, roomDepth / 2 - 0.068);
      group.add(capFront);

      const copperStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.008, 0.6),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 })
      );
      copperStrip.position.set(-2.85, 0.005, 2.2);
      group.add(copperStrip);

      zonesOverlayGroup = new THREE.Group();
      zonesOverlayGroup.visible = false;

      const restrictedFloor = new THREE.Mesh(
        new THREE.PlaneGeometry(3.0, 3.0),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, depthWrite: false })
      );
      restrictedFloor.rotation.x = -Math.PI / 2;
      restrictedFloor.position.set(0, 0.006, 0);
      zonesOverlayGroup.add(restrictedFloor);

      const semiRestrictedRing = new THREE.Mesh(
        new THREE.RingGeometry(1.52, 2.85, 4),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
      );
      semiRestrictedRing.rotation.x = -Math.PI / 2;
      semiRestrictedRing.rotation.z = Math.PI / 4;
      semiRestrictedRing.position.set(0, 0.005, 0);
      zonesOverlayGroup.add(semiRestrictedRing);

      group.add(zonesOverlayGroup);

      // طبقة خطوط الغازات الطبية المبسطة ومساحات الخلوص الهندسية (Medical Gas Lines & Clearances)
      servicesOverlayGroup = new THREE.Group();
      servicesOverlayGroup.visible = false;

      // نطاق الخلوص الآمن حول طاولة العمليات
      const tableClearanceZone = new THREE.Mesh(
        new THREE.PlaneGeometry(2.15, 2.55),
        new THREE.MeshBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0.16, depthWrite: false })
      );
      tableClearanceZone.rotation.x = -Math.PI / 2;
      tableClearanceZone.position.set(0, 0.008, 0.05);
      servicesOverlayGroup.add(tableClearanceZone);

      // خط إمداد الأوكسجين (O2) من الذراع السقفية إلى محطة التخدير
      const o2Curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.35, 1.95, -0.95),
        new THREE.Vector3(-0.75, 1.65, -1.35),
        new THREE.Vector3(-0.22, 1.15, -1.58)
      ]);
      const o2Pipe = new THREE.Mesh(
        new THREE.TubeGeometry(o2Curve, 24, 0.016, 10, false),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.3, metalness: 0.2 })
      );
      servicesOverlayGroup.add(o2Pipe);

      // خط الشفط الجراحي (Vacuum) من الذراع السقفية نحو منطقة الجراحة
      const vacCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.42, 1.82, 0.85),
        new THREE.Vector3(-0.65, 1.35, 0.95),
        new THREE.Vector3(0.45, 0.92, 0.65)
      ]);
      const vacPipe = new THREE.Mesh(
        new THREE.TubeGeometry(vacCurve, 24, 0.016, 10, false),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.2 })
      );
      servicesOverlayGroup.add(vacPipe);

      group.add(servicesOverlayGroup);

      scene.add(group);
      interactiveGroups['floor_walls'] = group;
    }

    let tableAnimState = {
      heightOffset: 0,
      targetHeight: 0,
      trendAngle: 0,
      targetTrend: 0,
      tiltAngle: 0,
      targetTilt: 0,
      backAngle: 0,
      targetBack: 0
    };
    let tableDynamicParts = {};

    function createHandControlTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 360;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 160, 360);

      ctx.fillStyle = '#22c55e';
      ctx.fillRect(28, 22, 104, 14);

      const btnColors = ['#38bdf8', '#2dd4bf', '#818cf8', '#34d399', '#fbbf24'];
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 2; col++) {
          ctx.fillStyle = btnColors[row];
          ctx.fillRect(24 + col * 62, 58 + row * 54, 50, 38);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 16px sans-serif';
          ctx.fillText(col === 0 ? '▲' : '▼', 41 + col * 62, 83 + row * 54);
        }
      }
      return new THREE.CanvasTexture(canvas);
    }

    function buildOperatingTable() {
      const group = new THREE.Group();
      group.name = 'operating_table';

      const base = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 1.05), materials.stainlessSteel);
      base.position.y = 0.04;
      base.castShadow = true;
      base.receiveShadow = true;
      group.add(base);

      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.56, 24), materials.chrome);
      column.position.y = 0.36;
      column.castShadow = true;
      group.add(column);

      const innerColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.38, 24), materials.stainlessSteel);
      innerColumn.position.y = 0.56;
      innerColumn.castShadow = true;
      group.add(innerColumn);
      tableDynamicParts.innerColumn = innerColumn;

      const overridePanel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.11), materials.blackPad);
      overridePanel.position.set(0.145, 0.44, 0);
      group.add(overridePanel);

      const tableTopGroup = new THREE.Group();
      tableTopGroup.position.y = 0.78;
      group.add(tableTopGroup);
      tableDynamicParts.tableTopGroup = tableTopGroup;

      const lowerFrame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 1.15), materials.stainlessSteel);
      lowerFrame.position.set(0, 0, 0.35);
      lowerFrame.castShadow = true;
      tableTopGroup.add(lowerFrame);

      const lowerPad = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.07, 1.13), materials.blackPad);
      lowerPad.position.set(0, 0.06, 0.35);
      lowerPad.castShadow = true;
      tableTopGroup.add(lowerPad);

      [-0.30, 0.30].forEach(rx => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.03, 1.1), materials.chrome);
        rail.position.set(rx, 0, 0.35);
        tableTopGroup.add(rail);
      });

      const handset = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.17, 0.025), materials.blackPad);
      handset.position.set(0.33, -0.02, 0.15);
      handset.rotation.z = -0.15;
      tableTopGroup.add(handset);

      const handsetFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.058, 0.155),
        new THREE.MeshBasicMaterial({ map: createHandControlTexture() })
      );
      handsetFace.rotation.y = Math.PI / 2;
      handsetFace.rotation.x = -0.15;
      handsetFace.position.set(0.364, -0.02, 0.15);
      tableTopGroup.add(handsetFace);

      const coilCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.33, -0.10, 0.15),
        new THREE.Vector3(0.35, -0.22, 0.08),
        new THREE.Vector3(0.28, -0.16, -0.02),
        new THREE.Vector3(0.22, -0.04, -0.08)
      ]);
      const coilCable = new THREE.Mesh(new THREE.TubeGeometry(coilCurve, 20, 0.008, 8, false), materials.blackPad);
      tableTopGroup.add(coilCable);

      const backrestPivot = new THREE.Group();
      backrestPivot.position.set(0, 0, -0.22);
      tableTopGroup.add(backrestPivot);
      tableDynamicParts.backrestPivot = backrestPivot;

      const backFrame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.56), materials.stainlessSteel);
      backFrame.position.set(0, 0, -0.28);
      backFrame.castShadow = true;
      backrestPivot.add(backFrame);

      const backPad = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.07, 0.54), materials.blackPad);
      backPad.position.set(0, 0.06, -0.28);
      backPad.castShadow = true;
      backrestPivot.add(backPad);

      const headFrame = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.045, 0.26), materials.stainlessSteel);
      headFrame.position.set(0, 0.01, -0.71);
      backrestPivot.add(headFrame);

      const headPad = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.24), materials.blackPad);
      headPad.position.set(0, 0.06, -0.71);
      backrestPivot.add(headPad);

      [-0.56, 0.56].forEach(ax => {
        const armBoard = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.14), materials.blackPad);
        armBoard.position.set(ax, 0.03, -0.25);
        armBoard.rotation.y = ax > 0 ? -0.18 : 0.18;
        armBoard.castShadow = true;
        backrestPivot.add(armBoard);
      });

      const sterileSheet = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.015, 0.85), materials.sterileDrape);
      sterileSheet.position.set(0, 0.102, 0.45);
      tableTopGroup.add(sterileSheet);

      patientGroup = new THREE.Group();
      patientGroup.position.set(0, 0.095, 0.05);

      const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.55, metalness: 0.02 });
      const pillowMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.6 });

      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.18), pillowMat);
      pillow.position.set(0, 0.025, -0.52);
      patientGroup.add(pillow);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 16), skinMat);
      head.scale.set(0.9, 1.05, 1.15);
      head.position.set(0, 0.095, -0.52);
      head.castShadow = true;
      patientGroup.add(head);

      const torsoDrape = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.15, 0.56), materials.sterileDrape);
      torsoDrape.position.set(0, 0.08, -0.14);
      torsoDrape.castShadow = true;
      patientGroup.add(torsoDrape);

      const legsDrape = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.68), materials.sterileDrape);
      legsDrape.position.set(0, 0.065, 0.48);
      legsDrape.castShadow = true;
      patientGroup.add(legsDrape);

      [-0.56, 0.56].forEach(ax => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.48, 14), skinMat);
        arm.rotation.x = Math.PI / 2;
        arm.position.set(ax, 0.045, -0.28);
        patientGroup.add(arm);
      });

      tableTopGroup.add(patientGroup);

      scene.add(group);
      interactiveGroups['operating_table'] = group;
    }

    function buildSurgicalLights() {
      const group = new THREE.Group();
      group.name = 'surgical_lights';

      const hubBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 24), materials.medicalWhite);
      hubBase.position.set(0.35, roomHeight - 0.07, -0.35);
      group.add(hubBase);

      const hubStem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.45, 20), materials.chrome);
      hubStem.position.set(0.35, roomHeight - 0.30, -0.35);
      group.add(hubStem);

      function createLightArmAndDome(startPos, elbowPos, domePos, radius, tiltX, tiltZ) {
        const arm1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.07, 0.08), materials.medicalWhite);
        arm1.position.copy(elbowPos);
        arm1.rotation.y = 0.5;
        group.add(arm1);

        const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.65, 16), materials.medicalWhite);
        arm2.position.set((elbowPos.x + domePos.x) / 2, (elbowPos.y + domePos.y) / 2 + 0.1, (elbowPos.z + domePos.z) / 2);
        arm2.rotation.z = 0.45;
        group.add(arm2);

        const domeGroup = new THREE.Group();
        domeGroup.position.copy(domePos);
        domeGroup.rotation.set(tiltX, 0, tiltZ);

        const outerRing = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.92, 0.09, 32), materials.medicalWhite);
        outerRing.castShadow = true;
        domeGroup.add(outerRing);

        const blueTrim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.98, 0.015, 12, 32), materials.medicalBlue);
        blueTrim.rotation.x = Math.PI / 2;
        domeGroup.add(blueTrim);

        const ledDisc = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.86, 32), materials.lightGlow);
        ledDisc.rotation.x = Math.PI / 2;
        ledDisc.position.y = -0.046;
        domeGroup.add(ledDisc);

        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.16, 16), materials.sterileDrape);
        handle.position.y = -0.11;
        domeGroup.add(handle);

        group.add(domeGroup);
      }

      createLightArmAndDome(
        new THREE.Vector3(0.35, 3.05, -0.35),
        new THREE.Vector3(0.55, 2.95, -0.1),
        new THREE.Vector3(0.55, 2.35, 0.25),
        0.34,
        -0.25,
        0.25
      );

      createLightArmAndDome(
        new THREE.Vector3(0.35, 3.05, -0.35),
        new THREE.Vector3(0.05, 2.85, -0.55),
        new THREE.Vector3(-0.35, 2.42, -0.35),
        0.28,
        0.22,
        -0.22
      );

      scene.add(group);
      interactiveGroups['surgical_lights'] = group;
    }

    let airflowParticles = null;
    let airflowVelocities = [];
    let showAirflow = true;

    function buildLaminarAirflowSystem() {
      const group = new THREE.Group();
      group.name = 'laminar_hepa';

      const canopyFrame = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.14, 2.85), materials.stainlessSteel);
      canopyFrame.position.set(0, roomHeight - 0.07, 0);
      group.add(canopyFrame);

      const panelSize = 0.64;
      for (let ix = -1.5; ix <= 1.5; ix += 1) {
        for (let iz = -1.5; iz <= 1.5; iz += 1) {
          const diffuser = new THREE.Mesh(new THREE.PlaneGeometry(panelSize, panelSize), materials.hepaGlow);
          diffuser.rotation.x = Math.PI / 2;
          diffuser.position.set(ix * 0.68, roomHeight - 0.142, iz * 0.68);
          group.add(diffuser);
        }
      }

      const skirtH = 0.22;
      const skirtMat = materials.glass;
      const sNorth = new THREE.Mesh(new THREE.BoxGeometry(2.85, skirtH, 0.015), skirtMat);
      sNorth.position.set(0, roomHeight - 0.14 - skirtH / 2, -1.42);
      group.add(sNorth);

      const sSouth = new THREE.Mesh(new THREE.BoxGeometry(2.85, skirtH, 0.015), skirtMat);
      sSouth.position.set(0, roomHeight - 0.14 - skirtH / 2, 1.42);
      group.add(sSouth);

      const sEast = new THREE.Mesh(new THREE.BoxGeometry(0.015, skirtH, 2.85), skirtMat);
      sEast.position.set(1.42, roomHeight - 0.14 - skirtH / 2, 0);
      group.add(sEast);

      const sWest = new THREE.Mesh(new THREE.BoxGeometry(0.015, skirtH, 2.85), skirtMat);
      sWest.position.set(-1.42, roomHeight - 0.14 - skirtH / 2, 0);
      group.add(sWest);

      scene.add(group);
      interactiveGroups['laminar_hepa'] = group;

      const particleCount = 340;
      const positions = new Float32Array(particleCount * 3);
      airflowVelocities = [];

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 2.55;
        positions[i * 3 + 1] = 0.25 + Math.random() * (roomHeight - 0.45);
        positions[i * 3 + 2] = (Math.random() - 0.5) * 2.55;
        airflowVelocities.push(0.012 + Math.random() * 0.008);
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const particleMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.045,
        transparent: true,
        opacity: 0.65
      });

      airflowParticles = new THREE.Points(particleGeo, particleMat);
      scene.add(airflowParticles);
    }

    function createVentilatorScreenTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 240;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 512, 240);

      ctx.fillStyle = '#cbd5e1';
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(18, 22 + i * 50, 58, 38);
      }

      ctx.fillStyle = '#090d16';
      ctx.fillRect(92, 18, 310, 204);

      ctx.fillStyle = '#ec4899';
      ctx.beginPath();
      ctx.moveTo(100, 95);
      for (let x = 100; x < 320; x += 2) {
        const mod = (x - 100) % 70;
        const y = mod < 35 ? 38 : 95;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(320, 95);
      ctx.fill();

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(100, 150);
      for (let x = 100; x < 320; x += 2) {
        const mod = (x - 100) % 70;
        const y = mod < 30 ? 112 : (mod < 55 ? 175 : 150);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(320, 150);
      ctx.fill();

      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(100, 212);
      for (let x = 100; x < 320; x += 2) {
        const mod = (x - 100) % 70;
        const y = mod < 35 ? 212 - mod * 1.3 : Math.min(212, 166 + (mod - 35) * 1.4);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(320, 212);
      ctx.fill();

      const badgeCols = ['#f472b6', '#38bdf8', '#facc15', '#4ade80'];
      badgeCols.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(334, 24 + i * 48, 60, 40);
      });

      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(455, 130, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(455, 130, 18, 0, Math.PI * 2);
      ctx.fill();

      return new THREE.CanvasTexture(canvas);
    }

    function createFlowmeterBankTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, 256, 320);

      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(18, 18, 220, 284);

      const tubeX = [56, 128, 200];
      const floatColors = ['#22c55e', '#3b82f6', '#0f172a'];
      const floatY = [135, 195, 160];

      tubeX.forEach((tx, idx) => {
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 4;
        ctx.strokeRect(tx - 14, 30, 28, 258);

        ctx.fillStyle = '#475569';
        for (let y = 45; y < 275; y += 16) {
          ctx.fillRect(tx - 10, y, 8, 2);
        }

        ctx.fillStyle = floatColors[idx];
        ctx.fillRect(tx - 8, floatY[idx], 16, 12);
      });

      return new THREE.CanvasTexture(canvas);
    }

    function buildAnesthesiaWorkstation() {
      const group = new THREE.Group();
      group.name = 'anesthesia_workstation';
      group.position.set(0.05, 0, -1.65);

      const drawerBlueMat = new THREE.MeshStandardMaterial({
        color: 0xb9d3e6,
        roughness: 0.4,
        metalness: 0.08
      });
      const amberGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0xd97706,
        transparent: true,
        opacity: 0.52,
        roughness: 0.15,
        metalness: 0.05
      });
      const darkRimMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.45,
        metalness: 0.25
      });

      const baseW = 0.78;
      const baseD = 0.62;

      const baseFrame = new THREE.Mesh(new THREE.BoxGeometry(baseW, 0.06, baseD), materials.medicalWhite);
      baseFrame.position.y = 0.14;
      baseFrame.castShadow = true;
      group.add(baseFrame);

      const wheelPositions = [
        [-baseW / 2 + 0.06, -baseD / 2 + 0.06],
        [ baseW / 2 - 0.06, -baseD / 2 + 0.06],
        [-baseW / 2 + 0.06,  baseD / 2 - 0.06],
        [ baseW / 2 - 0.06,  baseD / 2 - 0.06]
      ];
      wheelPositions.forEach(([wx, wz]) => {
        const fork = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), materials.medicalWhite);
        fork.position.set(wx, 0.11, wz);
        group.add(fork);

        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.036, 20), darkRimMat);
        tire.rotation.z = Math.PI / 2;
        tire.position.set(wx, 0.058, wz);
        tire.castShadow = true;
        group.add(tire);

        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.038, 16), materials.medicalWhite);
        hub.rotation.z = Math.PI / 2;
        hub.position.set(wx, 0.058, wz);
        group.add(hub);
      });

      const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.68, 0.54), materials.medicalWhite);
      pedestal.position.y = 0.51;
      pedestal.castShadow = true;
      group.add(pedestal);

      [0.48, 0.69].forEach(dy => {
        const blueDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.19, 0.04), drawerBlueMat);
        blueDrawer.position.set(0, dy, 0.275);
        blueDrawer.castShadow = true;
        group.add(blueDrawer);

        const topHandle = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.022, 0.018), materials.medicalBlue);
        topHandle.position.set(0, dy + 0.075, 0.295);
        group.add(topHandle);
      });

      const workSurface = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.035, 0.62), materials.stainlessSteel);
      workSurface.position.set(0.11, 0.87, 0.02);
      workSurface.castShadow = true;
      group.add(workSurface);

      const frontStrip = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.075, 0.56), materials.medicalWhite);
      frontStrip.position.set(0.11, 0.815, 0.02);
      group.add(frontStrip);

      [-0.22, -0.10, 0.42].forEach(kx => {
        const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.025, 16), darkRimMat);
        knob.rotation.x = Math.PI / 2;
        knob.position.set(kx, 0.815, 0.305);
        group.add(knob);
      });

      const sysX = -0.52;
      const sysZ = 0.05;
      const breathingBlock = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.34), materials.stainlessSteel);
      breathingBlock.position.set(sysX, 0.84, sysZ);
      breathingBlock.castShadow = true;
      group.add(breathingBlock);

      const bellowsDome = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.24, 24), amberGlassMat);
      bellowsDome.position.set(sysX, 1.01, sysZ - 0.02);
      group.add(bellowsDome);

      const bellowsInner = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.16, 20), materials.medicalWhite);
      bellowsInner.position.set(sysX, 0.97, sysZ - 0.02);
      group.add(bellowsInner);

      const aplKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.04, 16), darkRimMat);
      aplKnob.position.set(sysX - 0.05, 0.92, sysZ + 0.10);
      group.add(aplKnob);

      const lowerCanister = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.32, 24), amberGlassMat);
      lowerCanister.position.set(sysX, 0.61, sysZ + 0.02);
      lowerCanister.castShadow = true;
      group.add(lowerCanister);

      const canisterHolder = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.03, 0.22), materials.stainlessSteel);
      canisterHolder.position.set(sysX + 0.06, 0.44, sysZ + 0.02);
      group.add(canisterHolder);

      const upperBody = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.88, 0.48), materials.medicalWhite);
      upperBody.position.set(0, 1.32, -0.04);
      upperBody.castShadow = true;
      group.add(upperBody);

      const topRoof = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.04, 0.52), materials.medicalWhite);
      topRoof.position.set(0, 1.77, -0.03);
      group.add(topRoof);

      const bayBack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.40, 0.04), materials.wallAccent);
      bayBack.position.set(-0.13, 1.24, 0.18);
      group.add(bayBack);

      const vap1Body = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.26, 20), materials.medicalWhite);
      vap1Body.position.set(-0.22, 1.25, 0.22);
      vap1Body.castShadow = true;
      group.add(vap1Body);

      const vap1Cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.035, 20), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 }));
      vap1Cap.position.set(-0.22, 1.385, 0.22);
      group.add(vap1Cap);

      const vap2Body = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.26, 20), materials.medicalWhite);
      vap2Body.position.set(-0.05, 1.25, 0.22);
      vap2Body.castShadow = true;
      group.add(vap2Body);

      const vap2Cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.035, 20), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 }));
      vap2Cap.position.set(-0.05, 1.385, 0.22);
      group.add(vap2Cap);

      const flowmeterFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.22, 0.28),
        new THREE.MeshBasicMaterial({ map: createFlowmeterBankTexture() })
      );
      flowmeterFace.position.set(0.19, 1.22, 0.202);
      group.add(flowmeterFace);

      [0.11, 0.19, 0.27].forEach(gx => {
        const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.015, 16), materials.wallAccent);
        gauge.rotation.x = Math.PI / 2;
        gauge.position.set(gx, 1.41, 0.202);
        group.add(gauge);
      });

      const ventScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.64, 0.24),
        new THREE.MeshBasicMaterial({ map: createVentilatorScreenTexture() })
      );
      ventScreen.position.set(0, 1.61, 0.202);
      group.add(ventScreen);

      const monArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.03), materials.medicalWhite);
      monArm.position.set(-0.48, 1.50, -0.02);
      group.add(monArm);

      const monSwivel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 16), darkRimMat);
      monSwivel.position.set(-0.62, 1.55, 0.02);
      group.add(monSwivel);

      const monitorHousing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.07), darkRimMat);
      monitorHousing.position.set(-0.62, 1.77, 0.04);
      monitorHousing.rotation.y = 0.18;
      monitorHousing.castShadow = true;
      group.add(monitorHousing);

      const monitorScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.31), materials.monitorScreen);
      monitorScreen.position.set(-0.613, 1.77, 0.077);
      monitorScreen.rotation.y = 0.18;
      group.add(monitorScreen);

      const o2Cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.65, 20), new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.3 }));
      o2Cylinder.position.set(-0.24, 0.55, -0.34);
      group.add(o2Cylinder);

      scene.add(group);
      interactiveGroups['anesthesia_workstation'] = group;
    }

    function buildCeilingPendants() {
      const group = new THREE.Group();
      group.name = 'ceiling_pendants';

      function createPendantUnit(x, z, rotY) {
        const pGroup = new THREE.Group();

        const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 24), materials.medicalWhite);
        flange.position.set(x, roomHeight - 0.04, z);
        pGroup.add(flange);

        const dropTube = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.85, 20), materials.medicalWhite);
        dropTube.position.set(x, roomHeight - 0.45, z);
        pGroup.add(dropTube);

        const swivelArm = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.11, 0.13), materials.medicalWhite);
        swivelArm.position.set(x + 0.28, roomHeight - 0.85, z + 0.15);
        swivelArm.rotation.y = rotY;
        pGroup.add(swivelArm);

        const headX = x + 0.52;
        const headZ = z + 0.28;
        const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.85, 0.26), materials.medicalWhite);
        consoleBox.position.set(headX, 1.85, headZ);
        consoleBox.rotation.y = rotY;
        consoleBox.castShadow = true;
        pGroup.add(consoleBox);

        const gasColors = [0xffffff, 0x1e293b, 0xfacc15, 0x9333ea];
        gasColors.forEach((col, idx) => {
          const outlet = new THREE.Mesh(
            new THREE.CylinderGeometry(0.022, 0.022, 0.03, 16),
            new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 })
          );
          outlet.rotation.z = Math.PI / 2;
          outlet.position.set(headX + 0.135, 2.08 - idx * 0.11, headZ);
          pGroup.add(outlet);
        });

        const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.03, 0.38), materials.stainlessSteel);
        shelf.position.set(headX + 0.08, 1.38, headZ);
        pGroup.add(shelf);

        group.add(pGroup);
      }

      createPendantUnit(-1.85, -1.25, -0.45);
      createPendantUnit(-1.95, 0.55, 0.35);

      scene.add(group);
      interactiveGroups['ceiling_pendants'] = group;
    }

    function buildEsuAndLaparoscopicTower() {
      const group = new THREE.Group();
      group.name = 'esu_laparoscopic';
      group.position.set(1.6, 0, -0.4);
      group.rotation.y = -0.58;

      const bumperBlueMat = new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        roughness: 0.35,
        metalness: 0.1
      });
      const aluminumMat = new THREE.MeshStandardMaterial({
        color: 0xdbeafe,
        roughness: 0.3,
        metalness: 0.75
      });
      const darkScopeMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.35,
        metalness: 0.25
      });

      const cartW = 0.64;
      const cartD = 0.56;

      const baseFrame = new THREE.Mesh(new THREE.BoxGeometry(cartW, 0.045, cartD), materials.medicalWhite);
      baseFrame.position.y = 0.13;
      baseFrame.castShadow = true;
      group.add(baseFrame);

      const wheelOffsets = [
        [-cartW / 2 + 0.04, -cartD / 2 + 0.04],
        [ cartW / 2 - 0.04, -cartD / 2 + 0.04],
        [-cartW / 2 + 0.04,  cartD / 2 - 0.04],
        [ cartW / 2 - 0.04,  cartD / 2 - 0.04]
      ];

      wheelOffsets.forEach(([wx, wz]) => {
        const blueCap = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.11), bumperBlueMat);
        blueCap.position.set(wx, 0.135, wz);
        group.add(blueCap);

        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.036, 20), darkScopeMat);
        tire.rotation.z = Math.PI / 2;
        tire.position.set(wx, 0.052, wz);
        tire.castShadow = true;
        group.add(tire);

        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.038, 16), materials.medicalWhite);
        hub.rotation.z = Math.PI / 2;
        hub.position.set(wx, 0.052, wz);
        group.add(hub);
      });

      const drawerBox = new THREE.Mesh(new THREE.BoxGeometry(cartW - 0.06, 0.16, cartD - 0.06), materials.medicalWhite);
      drawerBox.position.y = 0.23;
      drawerBox.castShadow = true;
      group.add(drawerBox);

      const drawerHandle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.015), materials.stainlessSteel);
      drawerHandle.position.set(0, 0.23, (cartD - 0.06) / 2 + 0.005);
      group.add(drawerHandle);

      [-cartW / 2 + 0.045, cartW / 2 - 0.045].forEach(cx => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.065, 1.18, 0.09), aluminumMat);
        col.position.set(cx, 0.74, 0);
        col.castShadow = true;
        group.add(col);

        const blueStrip = new THREE.Mesh(new THREE.BoxGeometry(0.008, 1.16, 0.025), bumperBlueMat);
        blueStrip.position.set(cx + (cx > 0 ? 0.034 : -0.034), 0.74, 0);
        group.add(blueStrip);
      });

      const shelfHeights = [0.32, 0.62, 0.96, 1.32];
      shelfHeights.forEach(sy => {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(cartW, 0.032, cartD), materials.medicalWhite);
        shelf.position.y = sy;
        shelf.castShadow = true;
        shelf.receiveShadow = true;
        group.add(shelf);

        [
          [-cartW / 2, -cartD / 2],
          [ cartW / 2, -cartD / 2],
          [-cartW / 2,  cartD / 2],
          [ cartW / 2,  cartD / 2]
        ].forEach(([bx, bz]) => {
          const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.038, 0.085), bumperBlueMat);
          bumper.position.set(bx + (bx > 0 ? -0.035 : 0.035), sy, bz + (bz > 0 ? -0.035 : 0.035));
          group.add(bumper);
        });
      });

      const sideTray = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.022, 0.26), materials.medicalWhite);
      sideTray.position.set(-cartW / 2 - 0.08, 0.965, 0.04);
      sideTray.castShadow = true;
      group.add(sideTray);

      const procBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.42), materials.medicalWhite);
      procBox.position.set(0, 0.976 + 0.065, 0.02);
      procBox.castShadow = true;
      group.add(procBox);

      const procFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.44, 0.115),
        new THREE.MeshBasicMaterial({ map: createEndoUnitPanelTexture(false) })
      );
      procFace.position.set(0, 0.976 + 0.065, 0.231);
      group.add(procFace);

      const lightBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.42), materials.medicalWhite);
      lightBox.position.set(0, 0.976 + 0.13 + 0.065, 0.02);
      lightBox.castShadow = true;
      group.add(lightBox);

      const lightFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.44, 0.115),
        new THREE.MeshBasicMaterial({ map: createEndoUnitPanelTexture(true) })
      );
      lightFace.position.set(0, 0.976 + 0.13 + 0.065, 0.231);
      group.add(lightFace);

      const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.05), darkScopeMat);
      monStand.position.set(0, 1.32 + 0.11, -0.02);
      group.add(monStand);

      const monFrame = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.40, 0.035), darkScopeMat);
      monFrame.position.set(0, 1.66, 0.01);
      monFrame.castShadow = true;
      group.add(monFrame);

      const monScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.64, 0.36),
        new THREE.MeshBasicMaterial({ map: screenTextures.endo })
      );
      monScreen.position.set(0, 1.66, 0.029);
      group.add(monScreen);

      const poleX = cartW / 2 + 0.045;
      const poleZ = 0.08;
      const holderPole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.78, 16), materials.chrome);
      holderPole.position.set(poleX, 1.15, poleZ);
      holderPole.castShadow = true;
      group.add(holderPole);

      [0.96, 1.32].forEach(cy => {
        const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.032, 0.045), materials.stainlessSteel);
        clamp.position.set(cartW / 2 + 0.015, cy, poleZ);
        group.add(clamp);
      });

      const topBracket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.025, 0.16), materials.medicalWhite);
      topBracket.position.set(poleX + 0.02, 2.02, poleZ);
      topBracket.rotation.z = -0.18;
      group.add(topBracket);

      const scopeControlBody = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 0.28, 16), darkScopeMat);
      scopeControlBody.position.set(poleX + 0.04, 1.98, poleZ + 0.02);
      scopeControlBody.rotation.z = -0.12;
      scopeControlBody.castShadow = true;
      group.add(scopeControlBody);

      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 16), materials.chrome);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(poleX + 0.055, 2.06, poleZ + 0.045);
      group.add(knob);

      const scopeTubeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(poleX + 0.03, 1.85, poleZ + 0.02),
        new THREE.Vector3(poleX + 0.025, 1.25, poleZ + 0.03),
        new THREE.Vector3(poleX + 0.02, 0.65, poleZ + 0.035),
        new THREE.Vector3(poleX + 0.015, 0.28, poleZ + 0.04)
      ]);
      const scopeTube = new THREE.Mesh(new THREE.TubeGeometry(scopeTubeCurve, 24, 0.011, 10, false), darkScopeMat);
      scopeTube.castShadow = true;
      group.add(scopeTube);

      const lowerConnector = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.026, 0.14, 16), darkScopeMat);
      lowerConnector.position.set(poleX + 0.015, 0.25, poleZ + 0.04);
      group.add(lowerConnector);

      const connectorSilverPort = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.04, 12), materials.chrome);
      connectorSilverPort.rotation.x = Math.PI / 2;
      connectorSilverPort.position.set(poleX + 0.015, 0.25, poleZ + 0.075);
      group.add(connectorSilverPort);

      scene.add(group);
      interactiveGroups['esu_laparoscopic'] = group;
    }

    function buildMayoAndIvTables() {
      const group = new THREE.Group();
      group.name = 'mayo_iv_tables';

      const mayoBase = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.42), materials.stainlessSteel);
      mayoBase.position.set(-0.65, 0.03, 0.85);
      group.add(mayoBase);

      const mayoPole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.98, 16), materials.chrome);
      mayoPole.position.set(-0.82, 0.52, 0.85);
      group.add(mayoPole);

      const mayoTray = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.42), materials.sterileDrape);
      mayoTray.position.set(-0.58, 1.02, 0.85);
      mayoTray.castShadow = true;
      group.add(mayoTray);

      for (let i = -2; i <= 2; i++) {
        const inst = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.01, 0.22), materials.chrome);
        inst.position.set(-0.58 + i * 0.07, 1.04, 0.85);
        group.add(inst);
      }

      const backTableTop = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 0.58), materials.sterileDrape);
      backTableTop.position.set(-1.35, 0.88, 1.45);
      backTableTop.rotation.y = 0.4;
      backTableTop.castShadow = true;
      group.add(backTableTop);

      const legOffsets = [[-0.5, -0.22], [0.5, -0.22], [-0.5, 0.22], [0.5, 0.22]];
      legOffsets.forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.86, 12), materials.chrome);
        const angle = 0.4;
        const rx = lx * Math.cos(angle) - lz * Math.sin(angle);
        const rz = lx * Math.sin(angle) + lz * Math.cos(angle);
        leg.position.set(-1.35 + rx, 0.43, 1.45 + rz);
        group.add(leg);
      });

      const ivBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.05, 16), materials.chrome);
      ivBase.position.set(0.65, 0.04, -1.15);
      group.add(ivBase);

      const ivPole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.95, 16), materials.chrome);
      ivPole.position.set(0.65, 1.0, -1.15);
      group.add(ivPole);

      [-0.1, 0.1].forEach(dx => {
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.04), materials.glass);
        bag.position.set(0.65 + dx, 1.82, -1.15);
        group.add(bag);
      });

      scene.add(group);
      interactiveGroups['mayo_iv_tables'] = group;
    }

    function buildWallControlPanel() {
      const group = new THREE.Group();
      group.name = 'wall_control_ips';

      const panelFrame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.85, 1.15), materials.stainlessSteel);
      panelFrame.position.set(roomWidth / 2 - 0.07, 1.55, -1.2);
      group.add(panelFrame);

      const panelFace = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.78), materials.controlPanelScreen);
      panelFace.rotation.y = -Math.PI / 2;
      panelFace.position.set(roomWidth / 2 - 0.092, 1.55, -1.2);
      group.add(panelFace);

      const pacsFrame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.72, 0.95), materials.blackPad);
      pacsFrame.position.set(roomWidth / 2 - 0.07, 1.6, 0.1);
      group.add(pacsFrame);

      const pacsScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.88, 0.65),
        new THREE.MeshBasicMaterial({ map: screenTextures.pacs })
      );
      pacsScreen.rotation.y = -Math.PI / 2;
      pacsScreen.position.set(roomWidth / 2 - 0.092, 1.6, 0.1);
      group.add(pacsScreen);

      scene.add(group);
      interactiveGroups['wall_control_ips'] = group;
    }

    function buildEsuDiathermyUnit() {
      const group = new THREE.Group();
      group.name = 'esu_diathermy_unit';
      group.position.set(1.15, 0, 1.05);
      group.rotation.y = -0.65;

      const blueCableMat = new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        roughness: 0.4,
        metalness: 0.08
      });
      const rotaryDialMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.45,
        metalness: 0.3
      });

      // عربة طبية بعجلات بارتفاع عملي (0.86 م) لرفع جهاز الكي عن الأرضية
      const cartY = 0.86;

      // عجلات العربة الأربعة
      [
        [-0.22, -0.17],
        [ 0.22, -0.17],
        [-0.22,  0.17],
        [ 0.22,  0.17]
      ].forEach(([wx, wz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.028, 16), rotaryDialMat);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx, 0.042, wz);
        wheel.castShadow = true;
        group.add(wheel);
      });

      // قاعدة العربة السفلية
      const bottomBase = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.035, 0.40), materials.medicalWhite);
      bottomBase.position.y = 0.095;
      bottomBase.castShadow = true;
      group.add(bottomBase);

      // أعمدة العربة الرئيسية
      [
        [-0.22, -0.15],
        [ 0.22, -0.15],
        [-0.22,  0.15],
        [ 0.22,  0.15]
      ].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, cartY - 0.09, 14), materials.stainlessSteel);
        post.position.set(px, 0.095 + (cartY - 0.09) / 2, pz);
        post.castShadow = true;
        group.add(post);
      });

      // رف وسطي للعربة
      const midShelf = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.025, 0.38), materials.stainlessSteel);
      midShelf.position.y = 0.46;
      midShelf.castShadow = true;
      group.add(midShelf);

      // سطح العربة العلوي الذي يحمل جهاز الكي Schuco 120
      const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.035, 0.44), materials.stainlessSteel);
      standBase.position.y = cartY;
      standBase.castShadow = true;
      standBase.receiveShadow = true;
      group.add(standBase);

      const deckTopY = cartY + 0.018;

      // الهيكل الرئيسي لجهاز الكي Schuco 120 بلون أبيض فوق العربة
      const esuBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.145, 0.34), materials.medicalWhite);
      esuBody.position.set(0.02, deckTopY + 0.0725, -0.02);
      esuBody.castShadow = true;
      esuBody.receiveShadow = true;
      group.add(esuBody);

      // شعار علوي صغير على غطاء الجهاز
      const topLogo = new THREE.Mesh(
        new THREE.BoxGeometry(0.045, 0.004, 0.045),
        new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.3 })
      );
      topLogo.position.set(-0.02, deckTopY + 0.147, -0.04);
      group.add(topLogo);

      // الواجهة الأمامية لجهاز Schuco 120 (شاشة CUT الصفراء 006 و ENDO الزرقاء 012)
      const esuFrontPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(0.45, 0.14),
        new THREE.MeshBasicMaterial({ map: createSchuco120PanelTexture() })
      );
      esuFrontPanel.position.set(0.02, deckTopY + 0.0725, 0.151);
      group.add(esuFrontPanel);

      // المقابض الدوارة أسفل شاشة CUT وأسفل شاشة ENDO
      [-0.125, -0.025].forEach((kx) => {
        const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.022, 20), rotaryDialMat);
        knob.rotation.x = Math.PI / 2;
        knob.position.set(kx, deckTopY + 0.036, 0.162);
        knob.castShadow = true;
        group.add(knob);
      });

      // قلم الكي الجراحي الأزرق موضوع على سطح العربة بوضوح مع زرّي القطع والتخثير والإبرة المعدنية
      const pencilGroup = new THREE.Group();
      pencilGroup.position.set(-0.08, deckTopY + 0.015, 0.195);
      pencilGroup.rotation.y = -0.18;

      const pencilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.15, 16), blueCableMat);
      pencilBody.rotation.z = Math.PI / 2;
      pencilBody.castShadow = true;
      pencilGroup.add(pencilBody);

      const cutBtn = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.007, 0.012),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
      );
      cutBtn.position.set(0.01, 0.013, 0);
      pencilGroup.add(cutBtn);

      const coagBtn = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.007, 0.012),
        new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35 })
      );
      coagBtn.position.set(-0.015, 0.013, 0);
      pencilGroup.add(coagBtn);

      const electrodeTip = new THREE.Mesh(new THREE.ConeGeometry(0.004, 0.045, 12), materials.chrome);
      electrodeTip.rotation.z = -Math.PI / 2;
      electrodeTip.position.set(0.095, 0, 0);
      pencilGroup.add(electrodeTip);

      group.add(pencilGroup);

      // كابل قلم الكي الأزرق الملتف فوق العربة نحو المنفذ الأمامي
      const pencilCordCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.15, deckTopY + 0.008, 0.195),
        new THREE.Vector3(-0.09, deckTopY + 0.006, 0.175),
        new THREE.Vector3(-0.03, deckTopY + 0.018, 0.165),
        new THREE.Vector3(0.03, deckTopY + 0.006, 0.175),
        new THREE.Vector3(0.065, deckTopY + 0.045, 0.155),
        new THREE.Vector3(0.065, deckTopY + 0.036, 0.15)
      ]);
      const pencilCord = new THREE.Mesh(new THREE.TubeGeometry(pencilCordCurve, 28, 0.0065, 8, false), blueCableMat);
      pencilCord.castShadow = true;
      group.add(pencilCord);

      // دواسة القدم السوداء موضوعة على الرف الوسطي للعربة مع كابلها الأسود
      const footswitch = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.038, 0.16), materials.blackPad);
      footswitch.position.set(-0.12, 0.473 + 0.019, 0.04);
      footswitch.rotation.y = 0.22;
      footswitch.castShadow = true;
      group.add(footswitch);

      const pedalPlate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.014, 0.11), materials.blackPad);
      pedalPlate.position.set(-0.12, 0.473 + 0.042, 0.04);
      pedalPlate.rotation.set(-0.18, 0.22, 0);
      group.add(pedalPlate);

      const footCableCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.12, 0.49, -0.03),
        new THREE.Vector3(-0.11, 0.62, -0.10),
        new THREE.Vector3(-0.10, 0.75, -0.15),
        new THREE.Vector3(-0.10, deckTopY + 0.036, -0.18)
      ]);
      const footCable = new THREE.Mesh(new THREE.TubeGeometry(footCableCurve, 20, 0.006, 8, false), materials.blackPad);
      group.add(footCable);

      // لوحة التأريض البيضاء (Patient Return Pad) موضوعة على سطح العربة يمين الجهاز مع كابلها الأزرق
      const returnPad = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.01, 0.18), materials.medicalWhite);
      returnPad.position.set(0.17, deckTopY + 0.005, 0.17);
      returnPad.rotation.y = -0.12;
      returnPad.castShadow = true;
      returnPad.receiveShadow = true;
      group.add(returnPad);

      const padConnector = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.018, 0.055), blueCableMat);
      padConnector.position.set(0.16, deckTopY + 0.014, 0.07);
      padConnector.rotation.y = -0.12;
      group.add(padConnector);

      const padCableCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.16, deckTopY + 0.014, 0.04),
        new THREE.Vector3(0.14, deckTopY + 0.055, 0.09),
        new THREE.Vector3(0.12, deckTopY + 0.065, 0.14),
        new THREE.Vector3(0.11, deckTopY + 0.036, 0.15)
      ]);
      const padCable = new THREE.Mesh(new THREE.TubeGeometry(padCableCurve, 22, 0.0065, 8, false), blueCableMat);
      padCable.castShadow = true;
      group.add(padCable);

      scene.add(group);
      interactiveGroups['esu_diathermy_unit'] = group;
    }

    function buildExhaustAndHermeticDoor() {
      const group = new THREE.Group();
      group.name = 'exhaust_hermetic_door';

      function createExhaustGrille(x, y, z, rotY) {
        const grilleGroup = new THREE.Group();
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.32, 0.03), materials.stainlessSteel);
        grilleGroup.add(frame);

        for (let i = -3; i <= 3; i++) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.015, 0.035), materials.blackPad);
          slat.position.y = i * 0.038;
          grilleGroup.add(slat);
        }

        grilleGroup.position.set(x, y, z);
        grilleGroup.rotation.y = rotY;
        group.add(grilleGroup);
      }

      createExhaustGrille(-2.2, 0.28, -roomDepth / 2 + 0.07, 0);
      createExhaustGrille(2.2, 0.28, -roomDepth / 2 + 0.07, 0);
      createExhaustGrille(roomWidth / 2 - 0.07, 0.28, -2.2, -Math.PI / 2);

      const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.25, 1.45), materials.stainlessSteel);
      doorFrame.position.set(roomWidth / 2 - 0.07, 1.125, 1.75);
      group.add(doorFrame);

      const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.18, 1.36), materials.wallAccent);
      doorLeaf.position.set(roomWidth / 2 - 0.11, 1.09, 1.75);
      group.add(doorLeaf);

      const doorWindow = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.75, 0.45), materials.glass);
      doorWindow.position.set(roomWidth / 2 - 0.11, 1.45, 1.75);
      group.add(doorWindow);

      const sensor = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.14), materials.medicalBlue);
      sensor.position.set(roomWidth / 2 - 0.08, 1.25, 0.85);
      group.add(sensor);

      scene.add(group);
      interactiveGroups['exhaust_hermetic_door'] = group;
    }

    function createDefibScreenTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 360;
      canvas.height = 300;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#070c14';
      ctx.fillRect(0, 0, 360, 300);

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(8, 8, 344, 24);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('Adult  Non-Paced', 16, 24);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText('00:51', 300, 24);

      ctx.fillStyle = '#4ade80';
      ctx.font = 'bold 34px monospace';
      ctx.fillText('72', 18, 72);

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('NIBP mmHg', 135, 48);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('120/74 (89)', 135, 72);

      [105, 145].forEach((baseY, idx) => {
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = 14; x < 346; x += 2) {
          let y = baseY;
          const mod = (x + idx * 12) % 68;
          if (mod === 22) y = baseY - 22;
          else if (mod === 26) y = baseY + 14;
          else if (mod === 30) y = baseY - 8;
          if (x === 14) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('97', 16, 195);
      ctx.fillStyle = '#facc15';
      ctx.fillText('70', 82, 195);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText('38', 148, 195);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('22', 214, 195);

      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 14; x < 346; x += 2) {
        const mod = x % 80;
        const y = mod < 38 ? 215 : 238;
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 14; x < 346; x += 2) {
        const y = 275 - Math.abs(Math.sin(x * 0.055)) * 22;
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      return new THREE.CanvasTexture(canvas);
    }

    function createPhilipsFrontControlTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 220;
      canvas.height = 340;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#eceef2';
      ctx.fillRect(0, 0, 220, 340);

      ctx.strokeStyle = '#0d9488';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(82, 82, 42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#14b8a6';
      ctx.beginPath();
      ctx.arc(82, 82, 30, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ccfbf1';
      ctx.beginPath();
      ctx.arc(82, 82, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2dd4bf';
      ctx.fillRect(142, 38, 56, 36);
      ctx.fillStyle = '#93c5fd';
      ctx.fillRect(142, 82, 56, 36);

      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(112, 156, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('⚡', 100, 164);

      ctx.fillStyle = '#fb923c';
      ctx.fillRect(146, 136, 52, 40);

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.strokeRect(42, 198, 146, 108);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(46, 202, 138, 100);

      return new THREE.CanvasTexture(canvas);
    }

    function buildDefibrillatorAndCrashCart() {
      const group = new THREE.Group();
      group.name = 'defibrillator_crash_cart';
      group.position.set(-1.35, 0, -2.25);
      group.rotation.y = 0.25;

      const redCrashMat = new THREE.MeshStandardMaterial({
        color: 0xdc2626,
        roughness: 0.35,
        metalness: 0.15
      });
      const darkTrimMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.45,
        metalness: 0.25
      });
      const philipsBeigeMat = new THREE.MeshStandardMaterial({
        color: 0xeceef2,
        roughness: 0.35,
        metalness: 0.1
      });
      const greyHandleMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        roughness: 0.4,
        metalness: 0.25
      });

      const cartW = 0.62;
      const cartD = 0.48;

      const base = new THREE.Mesh(new THREE.BoxGeometry(cartW + 0.04, 0.05, cartD + 0.04), darkTrimMat);
      base.position.y = 0.11;
      base.castShadow = true;
      group.add(base);

      [
        [-cartW / 2 + 0.05, -cartD / 2 + 0.05],
        [ cartW / 2 - 0.05, -cartD / 2 + 0.05],
        [-cartW / 2 + 0.05,  cartD / 2 - 0.05],
        [ cartW / 2 - 0.05,  cartD / 2 - 0.05]
      ].forEach(([wx, wz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.032, 16), darkTrimMat);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx, 0.048, wz);
        group.add(wheel);
      });

      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(cartW, 0.78, cartD), redCrashMat);
      cabinet.position.y = 0.52;
      cabinet.castShadow = true;
      group.add(cabinet);

      [0.24, 0.40, 0.58, 0.78].forEach((dy, idx) => {
        const drawerH = idx >= 2 ? 0.16 : 0.12;
        const drawerFace = new THREE.Mesh(new THREE.BoxGeometry(cartW - 0.06, drawerH, 0.02), materials.medicalWhite);
        drawerFace.position.set(0, dy, cartD / 2 + 0.008);
        group.add(drawerFace);

        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.018), materials.chrome);
        handle.position.set(0, dy, cartD / 2 + 0.022);
        group.add(handle);
      });

      const topTray = new THREE.Mesh(new THREE.BoxGeometry(cartW + 0.04, 0.03, cartD + 0.04), materials.stainlessSteel);
      topTray.position.y = 0.925;
      topTray.castShadow = true;
      group.add(topTray);

      const o2Tank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.56, 16),
        new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.3 })
      );
      o2Tank.position.set(-cartW / 2 - 0.07, 0.48, 0);
      group.add(o2Tank);

      const defibW = 0.44;
      const defibH = 0.36;
      const defibD = 0.28;
      const defibBaseY = 0.94;

      const defibBody = new THREE.Mesh(new THREE.BoxGeometry(defibW, defibH, defibD), philipsBeigeMat);
      defibBody.position.set(0, defibBaseY + defibH / 2, 0.02);
      defibBody.castShadow = true;
      group.add(defibBody);

      const batteryPack = new THREE.Mesh(new THREE.BoxGeometry(defibW * 0.84, 0.09, 0.11), greyHandleMat);
      batteryPack.position.set(0, defibBaseY + defibH + 0.03, -0.04);
      group.add(batteryPack);

      const handleTopBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.032, 0.045), greyHandleMat);
      handleTopBar.position.set(0, defibBaseY + defibH + 0.075, 0.01);
      group.add(handleTopBar);

      [-0.07, 0.07].forEach(hx => {
        const handleLeg = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.08, 0.045), greyHandleMat);
        handleLeg.position.set(hx, defibBaseY + defibH + 0.035, 0.01);
        group.add(handleLeg);
      });

      const leftBezel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.31, 0.02), darkTrimMat);
      leftBezel.position.set(-0.095, defibBaseY + 0.18, defibD / 2 + 0.024);
      group.add(leftBezel);

      const defibScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.185, 0.23),
        new THREE.MeshBasicMaterial({ map: createDefibScreenTexture() })
      );
      defibScreen.position.set(-0.095, defibBaseY + 0.195, defibD / 2 + 0.036);
      group.add(defibScreen);

      const rightPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(0.19, 0.32),
        new THREE.MeshBasicMaterial({ map: createPhilipsFrontControlTexture() })
      );
      rightPanel.position.set(0.115, defibBaseY + 0.18, defibD / 2 + 0.022);
      group.add(rightPanel);

      [-0.17, 0.17].forEach((px, idx) => {
        const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.032, 0.036), greyHandleMat);
        paddle.position.set(px, defibBaseY + defibH + 0.065, 0.03);
        paddle.castShadow = true;
        group.add(paddle);

        const cordCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(px + (idx === 0 ? -0.06 : 0.06), defibBaseY + defibH + 0.065, 0.03),
          new THREE.Vector3(px + (idx === 0 ? -0.11 : 0.11), defibBaseY + defibH + 0.02, 0.02),
          new THREE.Vector3(px + (idx === 0 ? -0.09 : 0.09), defibBaseY + 0.24, -0.03),
          new THREE.Vector3(px + (idx === 0 ? -0.05 : 0.05), defibBaseY + 0.18, 0.02)
        ]);
        const cord = new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 18, 0.007, 8, false), greyHandleMat);
        group.add(cord);
      });

      scene.add(group);
      interactiveGroups['defibrillator_crash_cart'] = group;
    }

    buildRoomArchitecture();
    buildOperatingTable();
    buildSurgicalLights();
    buildLaminarAirflowSystem();
    buildAnesthesiaWorkstation();
    buildCeilingPendants();
    buildEsuAndLaparoscopicTower();
    buildMayoAndIvTables();
    buildWallControlPanel();
    buildExhaustAndHermeticDoor();
    buildDefibrillatorAndCrashCart();
    buildEsuDiathermyUnit();

    /**
     * ============================================================================
     * 5. إنشاء المؤشرات التفاعلية ثلاثية الأبعاد (HTML Projected Pins & Raycasting)
     * ============================================================================
     */