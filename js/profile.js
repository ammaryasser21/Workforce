function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  const clickedBtn = event.currentTarget;
  clickedBtn.classList.add('active');

  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });

  const selectedTab = document.getElementById(tabId + '-tab');
  if (selectedTab) {
    selectedTab.classList.add('active');
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const profileForm = document.getElementById('profile-form');
  const editBtn = document.querySelector('.edit-profile-btn');
  const cancelBtn = document.getElementById('cancel-edit-btn');

  if (editBtn && profileForm) {
    editBtn.addEventListener('click', function () {
      profileForm.classList.add('editing');
      editBtn.style.display = 'none';
    });
  }

  if (cancelBtn && profileForm) {
    cancelBtn.addEventListener('click', function () {
      profileForm.classList.remove('editing');
      editBtn.style.display = 'flex';
    });
  }

  const addAddressBtn = document.querySelector('.add-address-btn');
  const newAddressContainer = document.getElementById('new-address-form-container');
  const addressesList = document.getElementById('addresses-list');
  const cancelAddressBtn = document.getElementById('cancel-address-btn');

  if (addAddressBtn && newAddressContainer && addressesList && cancelAddressBtn) {
    addAddressBtn.addEventListener('click', function () {
      newAddressContainer.style.display = 'block';
      addressesList.style.display = 'none';
      addAddressBtn.style.display = 'none';
    });

    cancelAddressBtn.addEventListener('click', function () {
      newAddressContainer.style.display = 'none';
      addressesList.style.display = 'grid';
      addAddressBtn.style.display = 'flex';
    });
  }
  var addressesGrid = document.getElementById('addresses-list');
  if (addressesGrid) {
    addressesGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('.set-default-btn');
      if (!btn) return;
      var card = btn.closest('.address-card');
      if (!card || card.classList.contains('default')) return;

      addressesGrid.querySelectorAll('.address-card').forEach(function (c) {
        c.classList.remove('default');
      });
      card.classList.add('default');
    });
  }
  const notificationToggleBtn = document.getElementById('notification-toggle-btn');
  const notificationsList = document.getElementById('notifications-list');
  const notificationsDisabledCard = document.getElementById('notifications-disabled-card');
  const notificationsEnableBtn = document.getElementById('notifications-enable-btn');
  const markReadBtn = document.getElementById('mark-read-btn');
  const headerActions = document.getElementById('notifications-header-actions');
  let notificationsEnabled = true;

  function toggleNotifications(enabled) {
    notificationsEnabled = enabled;
    
    if (enabled) {
      notificationToggleBtn.innerHTML = '<i class="fa-regular fa-bell"></i> الإشعارات مفعلة';
      notificationToggleBtn.classList.remove('danger');
      notificationsList.style.display = 'flex';
      notificationsDisabledCard.style.display = 'none';
      markReadBtn.style.display = 'flex';
    } else {
      notificationToggleBtn.innerHTML = '<i class="fa-regular fa-bell"></i> الإشعارات غير مفعلة';
      notificationToggleBtn.classList.add('danger');
      notificationsList.style.display = 'none';
      notificationsDisabledCard.style.display = 'flex';
      markReadBtn.style.display = 'none';
    }
  }

  if (notificationToggleBtn) {
    notificationToggleBtn.addEventListener('click', function () {
      toggleNotifications(!notificationsEnabled);
    });
  }

  if (notificationsEnableBtn) {
    notificationsEnableBtn.addEventListener('click', function () {
      toggleNotifications(true);
    });
  }
});
