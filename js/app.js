const hotspotsLayer = document.getElementById('hotspots-layer');
    const partsListEl = document.getElementById('parts-list');
    const fbPartSelect = document.getElementById('fb-part');
    const pinElements = {};
    let selectedPartIndex = -1;
    let showPins = true;
    let showPatient = true;
    let showZones = false;
    let showServices = false;

    OR_COMPONENTS_DATA.forEach((part, index) => {
      const opt = document.createElement('option');
      opt.value = `${part.number} - ${part.title}`;
      opt.textContent = `${part.number}. ${part.title}`;
      fbPartSelect.appendChild(opt);

      const pin = document.createElement('div');
      pin.className = 'hotspot-pin';
      pin.dataset.index = index;
      pin.innerHTML = `
        <div class="pin-badge">${part.number}</div>
        <div class="pin-label">${part.title}</div>
      `;
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        selectComponent(index);
      });
      hotspotsLayer.appendChild(pin);
      pinElements[part.id] = pin;

      const card = document.createElement('div');
      card.className = 'glass-card p-3 rounded-xl cursor-pointer flex items-center gap-3';
      card.dataset.index = index;
      card.innerHTML = `
        <div class="w-8 h-8 rounded-lg bg-white text-purple-900 text-xs flex items-center justify-center shrink-0 shadow">
          ${part.number}
        </div>
        <div class="min-w-0 flex-1">
          <h4 class="text-xs text-white truncate">${part.title}</h4>
          <p class="text-[10px] text-purple-200 truncate">${part.category}</p>
        </div>
        <i class="fa-solid ${part.icon} text-white text-xs"></i>
      `;
      card.addEventListener('click', () => selectComponent(index));
      partsListEl.appendChild(card);
    });

    /**
     * ============================================================================
     * 6. التفاعل، تحريك الكاميرا السلس، وعرض الشرح التفصيلي
     * ============================================================================
     */
    let targetCamPos = null;
    let targetControlsLookAt = null;
    let isCameraAnimating = false;

    const detailDrawer = document.getElementById('detail-drawer');
    const indexDrawer = document.getElementById('index-drawer');

    
    let soloPartId = null;
    const soloReturnBtn = document.getElementById('solo-return-btn');
    const soloKeyLight = new THREE.DirectionalLight(0xf3e8ff, 0.9);
    soloKeyLight.position.set(3, 5, 4);
    soloKeyLight.visible = false;
    scene.add(soloKeyLight);

    function fitCameraToObject(object3D) {
      if (!object3D) return;
      const box = new THREE.Box3().setFromObject(object3D);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.75);
      const fov = camera.fov * (Math.PI / 180);
      const isMobile = window.innerWidth < 640;
      const dist = (maxDim / (2 * Math.tan(fov / 2))) * (isMobile ? 1.75 : 1.35);
      const offsetY = isMobile ? -maxDim * 0.22 : 0;
      animateCameraTo(
        new THREE.Vector3(center.x + dist * 0.75, center.y + dist * 0.45, center.z + dist * 0.75),
        new THREE.Vector3(center.x, center.y + offsetY, center.z)
      );
    }

    function enterSoloMode(partId) {
      if (!partId || partId === 'floor_walls') return;
      soloPartId = partId;
      document.body.classList.add('solo-mode');
      if (soloReturnBtn) soloReturnBtn.classList.remove('hidden');
      Object.entries(interactiveGroups).forEach(([id, grp]) => {
        grp.visible = (id === partId);
      });
      if (airflowParticles) airflowParticles.visible = false;
      if (zonesOverlayGroup) zonesOverlayGroup.visible = false;
      if (servicesOverlayGroup) servicesOverlayGroup.visible = false;
      scene.background = new THREE.Color(0x090612);
      if (scene.fog) scene.fog.density = 0.0;
      soloKeyLight.visible = true;
      fitCameraToObject(interactiveGroups[partId]);
    }

    function exitSoloMode() {
      soloPartId = null;
      document.body.classList.remove('solo-mode');
      if (soloReturnBtn) soloReturnBtn.classList.add('hidden');
      Object.values(interactiveGroups).forEach(grp => { grp.visible = true; });
      if (airflowParticles) airflowParticles.visible = showAirflow;
      if (zonesOverlayGroup) zonesOverlayGroup.visible = showZones;
      if (servicesOverlayGroup) servicesOverlayGroup.visible = showServices;
      scene.background = new THREE.Color(0x0b1320);
      if (scene.fog) scene.fog.density = 0.025;
      soloKeyLight.visible = false;
      selectedPartIndex = -1;
      detailDrawer.classList.add('closed');
      Object.values(pinElements).forEach(el => el.classList.remove('selected'));
      const ov = CAMERA_PRESETS.overview;
      animateCameraTo(ov.pos, ov.target);
    }

    if (soloReturnBtn) soloReturnBtn.addEventListener('click', exitSoloMode);

    function animateCameraTo(pos, lookAt) {
      targetCamPos = pos.clone();
      targetControlsLookAt = lookAt.clone();
      isCameraAnimating = true;
    }

    function selectComponent(index) {
      if (index < 0 || index >= OR_COMPONENTS_DATA.length) return;
      selectedPartIndex = index;
      const part = OR_COMPONENTS_DATA[index];

      Object.values(pinElements).forEach(el => el.classList.remove('selected'));
      if (pinElements[part.id]) pinElements[part.id].classList.add('selected');

      document.querySelectorAll('#parts-list .glass-card').forEach((card, idx) => {
        if (idx === index) {
          card.classList.add('active');
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          card.classList.remove('active');
        }
      });

      document.getElementById('detail-number').textContent = part.number;
      document.getElementById('detail-category').textContent = part.category;
      document.getElementById('detail-title').textContent = part.title;
      document.getElementById('detail-en-title').textContent = part.enTitle;
      document.getElementById('detail-function').textContent = part.functionDesc;
      document.getElementById('detail-safety').textContent = part.safety;

      const compList = document.getElementById('detail-components');
      compList.innerHTML = part.components.map(c => `<li>${c}</li>`).join('');

      const specsDiv = document.getElementById('detail-specs');
      specsDiv.innerHTML = part.specs.map(s => `
        <div class="flex items-start gap-2">
          <i class="fa-solid fa-check-circle text-purple-700 mt-1 text-[11px]"></i>
          <span>${s}</span>
        </div>
      `).join('');

      document.getElementById('tour-indicator').textContent = `${part.number} / ${OR_COMPONENTS_DATA.length}`;

      const tableRemotePanel = document.getElementById('table-remote-panel');
      if (part.id === 'operating_table') {
        tableRemotePanel.classList.remove('hidden');
      } else {
        tableRemotePanel.classList.add('hidden');
      }

      detailDrawer.classList.remove('closed');
      if (part.id !== 'floor_walls') { enterSoloMode(part.id); } else { animateCameraTo(part.camPos, part.camTarget); }
    }

    document.querySelectorAll('.table-ctrl-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cmd = btn.dataset.tableCmd;
        if (cmd === 'heightUp') tableAnimState.targetHeight = Math.min(0.22, tableAnimState.targetHeight + 0.07);
        if (cmd === 'heightDown') tableAnimState.targetHeight = Math.max(-0.14, tableAnimState.targetHeight - 0.07);
        if (cmd === 'trendHeadDown') tableAnimState.targetTrend = Math.min(0.24, tableAnimState.targetTrend + 0.08);
        if (cmd === 'trendHeadUp') tableAnimState.targetTrend = Math.max(-0.24, tableAnimState.targetTrend - 0.08);
        if (cmd === 'tiltLeft') tableAnimState.targetTilt = Math.min(0.24, tableAnimState.targetTilt + 0.08);
        if (cmd === 'tiltRight') tableAnimState.targetTilt = Math.max(-0.24, tableAnimState.targetTilt - 0.08);
        if (cmd === 'backUp') tableAnimState.targetBack = Math.min(0.55, tableAnimState.targetBack + 0.14);
        if (cmd === 'backDown') tableAnimState.targetBack = Math.max(0, tableAnimState.targetBack - 0.14);
      });
    });

    document.getElementById('btn-table-reset').addEventListener('click', () => {
      tableAnimState.targetHeight = 0;
      tableAnimState.targetTrend = 0;
      tableAnimState.targetTilt = 0;
      tableAnimState.targetBack = 0;
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const pointerDownPos = { x: 0, y: 0 };

    renderer.domElement.addEventListener('pointerdown', (e) => {
      pointerDownPos.x = e.clientX;
      pointerDownPos.y = e.clientY;
    });

    renderer.domElement.addEventListener('pointerup', (e) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return;

      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const equipmentIds = OR_COMPONENTS_DATA.map(p => p.id).filter(id => id !== 'floor_walls');
      const objectsToTest = equipmentIds.map(id => interactiveGroups[id]).filter(Boolean);
      const intersects = raycaster.intersectObjects(objectsToTest, true);

      if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj && !obj.name) {
          obj = obj.parent;
        }
        if (obj && obj.name) {
          const foundIdx = OR_COMPONENTS_DATA.findIndex(p => p.id === obj.name);
        if (foundIdx !== -1) {
          selectComponent(foundIdx);
        }
      }
    }
  });

    const CAMERA_PRESETS = {
      overview:   { pos: new THREE.Vector3(4.3, 2.7, 4.3), target: new THREE.Vector3(0, 1.1, 0) },
      surgical:   { pos: new THREE.Vector3(2.4, 2.1, 2.4), target: new THREE.Vector3(0, 1.1, 0) },
      anesthesia: { pos: new THREE.Vector3(1.5, 1.85, 0.2), target: new THREE.Vector3(-0.6, 1.35, -1.4) },
      hvac:       { pos: new THREE.Vector3(3.2, 2.6, 3.2), target: new THREE.Vector3(0, 2.5, 0) },
      walls:      { pos: new THREE.Vector3(0.4, 1.65, 1.2), target: new THREE.Vector3(2.9, 1.35, -0.3) }
    };

    document.querySelectorAll('.cam-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cam-preset-btn').forEach(b => {
          b.classList.remove('active', 'bg-white', 'text-purple-900');
          b.classList.add('bg-purple-950/80', 'text-white');
        });
        btn.classList.add('active', 'bg-white', 'text-purple-900');
        btn.classList.remove('bg-purple-950/80', 'text-white');

        const preset = CAMERA_PRESETS[btn.dataset.preset];
        if (preset) animateCameraTo(preset.pos, preset.target);
      });
    });

    document.getElementById('btn-toggle-index').addEventListener('click', () => {
      indexDrawer.classList.toggle('closed');
    });
    document.getElementById('close-index-btn').addEventListener('click', () => {
      indexDrawer.classList.add('closed');
    });
    document.getElementById('close-detail-btn').addEventListener('click', () => {
      if (soloPartId) exitSoloMode();
      else detailDrawer.classList.add('closed');
    });

    document.getElementById('btn-toggle-airflow').addEventListener('click', () => {
      showAirflow = !showAirflow;
      if (airflowParticles) airflowParticles.visible = showAirflow;
      document.getElementById('airflow-btn-text').textContent = showAirflow
        ? 'إخفاء تدفق الهواء HEPA'
        : 'إظهار تدفق الهواء HEPA';
    });

    document.getElementById('btn-toggle-patient').addEventListener('click', () => {
      showPatient = !showPatient;
      if (patientGroup) patientGroup.visible = showPatient;
      document.getElementById('patient-btn-text').textContent = showPatient
        ? 'إخفاء المريض'
        : 'إظهار المريض';
    });

    document.getElementById('btn-toggle-zones').addEventListener('click', () => {
      showZones = !showZones;
      if (zonesOverlayGroup) zonesOverlayGroup.visible = showZones;
      document.getElementById('zones-legend').classList.toggle('hidden', !showZones);
      document.getElementById('zones-btn-text').textContent = showZones
        ? 'إخفاء المناطق'
        : 'مناطق التعقيم';
    });

    document.getElementById('btn-toggle-services').addEventListener('click', () => {
      showServices = !showServices;
      if (servicesOverlayGroup) servicesOverlayGroup.visible = showServices;
      document.getElementById('services-legend').classList.toggle('hidden', !showServices);
      document.getElementById('services-btn-text').textContent = showServices
        ? 'إخفاء الغازات والخلوص'
        : 'خطوط الغازات والخلوص';
    });

    document.querySelectorAll('.screen-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.screenMode;
        const chosenTex = screenTextures[mode] || screenTextures.vitals;
        dynamicScreenMaterials.forEach(mat => {
          mat.map = chosenTex;
          mat.needsUpdate = true;
        });

        document.querySelectorAll('.screen-mode-btn').forEach(b => {
          b.classList.remove('bg-purple-800', 'text-white');
          b.classList.add('bg-purple-100', 'text-purple-900');
        });
        btn.classList.remove('bg-purple-100', 'text-purple-900');
        btn.classList.add('bg-purple-800', 'text-white');
      });
    });

    const feedbackModal = document.getElementById('feedback-modal');
    const fbReviewerInput = document.getElementById('fb-reviewer');
    const fbNoteInput = document.getElementById('fb-note');
    const fbPreviewEl = document.getElementById('fb-preview');

    function updateFeedbackPreview() {
      const reviewer = fbReviewerInput.value.trim() || 'مختص / مراجع';
      const partName = selectedPartIndex !== -1
        ? `${OR_COMPONENTS_DATA[selectedPartIndex].number} - ${OR_COMPONENTS_DATA[selectedPartIndex].title}`
        : fbPartSelect.value;
      const note = fbNoteInput.value.trim() || 'يرجى مراجعة التصميم والمواصفات وإضافة التعديلات المطلوبة.';

      fbPreviewEl.textContent =
        `📋 ملاحظة على نموذج غرفة العمليات 3D\n` +
        `• المراجع: ${reviewer}\n` +
        `• النظام / العنصر: ${partName}\n` +
        `• الملاحظة: ${note}`;
    }

    document.getElementById('btn-open-feedback').addEventListener('click', () => {
      if (selectedPartIndex !== -1) {
        const p = OR_COMPONENTS_DATA[selectedPartIndex];
        fbPartSelect.value = `${p.number} - ${p.title}`;
      }
      updateFeedbackPreview();
      feedbackModal.classList.remove('hidden');
    });

    document.getElementById('close-feedback-btn').addEventListener('click', () => {
      feedbackModal.classList.add('hidden');
    });

    [fbReviewerInput, fbPartSelect, fbNoteInput].forEach(el => {
      el.addEventListener('input', updateFeedbackPreview);
      el.addEventListener('change', updateFeedbackPreview);
    });

    document.getElementById('btn-copy-feedback').addEventListener('click', () => {
      updateFeedbackPreview();
      const tempTextArea = document.createElement('textarea');
      tempTextArea.value = fbPreviewEl.textContent;
      document.body.appendChild(tempTextArea);
      tempTextArea.select();
      try {
        document.execCommand('copy');
        document.getElementById('copy-fb-text').textContent = 'تم النسخ!';
        setTimeout(() => {
          document.getElementById('copy-fb-text').textContent = 'نسخ الملاحظة';
        }, 1800);
      } catch (err) {
        document.getElementById('copy-fb-text').textContent = 'تعذر النسخ';
      }
      document.body.removeChild(tempTextArea);
    });

    document.getElementById('btn-toggle-pins').addEventListener('click', () => {
      showPins = !showPins;
      hotspotsLayer.style.display = showPins ? 'block' : 'none';
      document.getElementById('pins-btn-text').textContent = showPins
        ? 'إخفاء المؤشرات'
        : 'إظهار المؤشرات';
    });

    function goNextPart() {
      const next = (selectedPartIndex + 1) % OR_COMPONENTS_DATA.length;
      selectComponent(next);
    }
    function goPrevPart() {
      const prev = selectedPartIndex <= 0 ? OR_COMPONENTS_DATA.length - 1 : selectedPartIndex - 1;
      selectComponent(prev);
    }

    document.getElementById('btn-next-part').addEventListener('click', goNextPart);
    document.getElementById('btn-prev-part').addEventListener('click', goPrevPart);
    document.getElementById('drawer-next-btn').addEventListener('click', goNextPart);
    document.getElementById('drawer-prev-btn').addEventListener('click', goPrevPart);
    document.getElementById('drawer-focus-btn').addEventListener('click', () => {
      if (selectedPartIndex !== -1) {
        const part = OR_COMPONENTS_DATA[selectedPartIndex];
        animateCameraTo(part.camPos, part.camTarget);
      }
    });

    controls.addEventListener('start', () => {
      isCameraAnimating = false;
    });

    /**
     * ============================================================================
     * 7. تحديث مواقع المؤشرات 3D وحلقة الرسم المستمرة (Animation Loop)
     * ============================================================================
     */
    const tempVec = new THREE.Vector3();

    function updateHotspotsPosition() {
      if (!showPins || soloPartId) return;
      OR_COMPONENTS_DATA.forEach(part => {
        const pin = pinElements[part.id];
        if (!pin) return;

        tempVec.copy(part.pinOffset);
        tempVec.project(camera);

        if (tempVec.z > 1) {
          pin.style.opacity = '0';
          pin.style.pointerEvents = 'none';
        } else {
          const x = (tempVec.x * 0.5 + 0.5) * window.innerWidth;
          const y = (-(tempVec.y * 0.5) + 0.5) * window.innerHeight;
          pin.style.left = `${x}px`;
          pin.style.top = `${y}px`;
          pin.style.opacity = '1';
          pin.style.pointerEvents = 'auto';
        }
      });
    }

    function animate() {
      requestAnimationFrame(animate);

      if (isCameraAnimating && targetCamPos && targetControlsLookAt) {
        camera.position.lerp(targetCamPos, 0.065);
        controls.target.lerp(targetControlsLookAt, 0.065);
        if (camera.position.distanceTo(targetCamPos) < 0.03 && controls.target.distanceTo(targetControlsLookAt) < 0.03) {
          isCameraAnimating = false;
        }
      }

      if (tableDynamicParts.tableTopGroup) {
        tableAnimState.heightOffset += (tableAnimState.targetHeight - tableAnimState.heightOffset) * 0.08;
        tableAnimState.trendAngle += (tableAnimState.targetTrend - tableAnimState.trendAngle) * 0.08;
        tableAnimState.tiltAngle += (tableAnimState.targetTilt - tableAnimState.tiltAngle) * 0.08;
        tableAnimState.backAngle += (tableAnimState.targetBack - tableAnimState.backAngle) * 0.08;

        tableDynamicParts.tableTopGroup.position.y = 0.78 + tableAnimState.heightOffset;
        tableDynamicParts.innerColumn.position.y = 0.56 + tableAnimState.heightOffset * 0.85;
        tableDynamicParts.tableTopGroup.rotation.x = tableAnimState.trendAngle;
        tableDynamicParts.tableTopGroup.rotation.z = tableAnimState.tiltAngle;
        tableDynamicParts.backrestPivot.rotation.x = tableAnimState.backAngle;
      }

      if (showAirflow && airflowParticles) {
        const posAttr = airflowParticles.geometry.attributes.position;
        const arr = posAttr.array;
        for (let i = 0; i < airflowVelocities.length; i++) {
          arr[i * 3 + 1] -= airflowVelocities[i];
          if (arr[i * 3 + 1] < 1.15) {
            arr[i * 3] += (arr[i * 3] >= 0 ? 0.006 : -0.006);
            arr[i * 3 + 2] += (arr[i * 3 + 2] >= 0 ? 0.006 : -0.006);
          }
          if (arr[i * 3 + 1] < 0.15) {
            arr[i * 3] = (Math.random() - 0.5) * 2.55;
            arr[i * 3 + 1] = roomHeight - 0.2;
            arr[i * 3 + 2] = (Math.random() - 0.5) * 2.55;
          }
        }
        posAttr.needsUpdate = true;
      }

      controls.update();
      updateHotspotsPosition();
      renderer.render(scene, camera);
    }

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (window.innerWidth < 640 && selectedPartIndex === -1) {
        indexDrawer.classList.add('closed');
      }
    });

    window.onload = function () {
      const loader = document.getElementById('loader');
      setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
      }, 450);

      if (window.innerWidth < 640) {
        indexDrawer.classList.add('closed');
      }

      animate();
    };

    // Rim light for Solo Mode
    const soloRimLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
    soloRimLight.position.set(-3, 2.5, -3);
    soloRimLight.visible = false;
    scene.add(soloRimLight);

    const origEnterSolo = typeof enterSoloMode === 'function' ? enterSoloMode : null;
    if (origEnterSolo) {
      const _enterSolo = enterSoloMode;
      enterSoloMode = function(partId) {
        _enterSolo(partId);
        soloRimLight.visible = true;
      };
      const _exitSolo = exitSoloMode;
      exitSoloMode = function() {
        _exitSolo();
        soloRimLight.visible = false;
      };
    }

    // Export feedback as TXT file
    const fbModalFooter = document.querySelector('#feedback-modal .flex.items-center.justify-end.gap-2');
    if (fbModalFooter && !document.getElementById('btn-export-feedback')) {
      const exportBtn = document.createElement('button');
      exportBtn.id = 'btn-export-feedback';
      exportBtn.className = 'px-3.5 py-2 rounded-xl bg-purple-100 hover:bg-purple-200 text-purple-900 text-xs flex items-center gap-1.5 border border-purple-300';
      exportBtn.innerHTML = '<i class="fa-solid fa-download"></i><span>تنزيل TXT</span>';
      exportBtn.addEventListener('click', () => {
        updateFeedbackPreview();
        const blob = new Blob([fbPreviewEl.textContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'or-3d-feedback.txt';
        a.click();
        URL.revokeObjectURL(url);
      });
      fbModalFooter.prepend(exportBtn);
    }
