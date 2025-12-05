import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements AfterViewInit {
  email = 'isim.soyisim@sirket.io';
  firstName = '';
  lastName = '';
  birthDate = '';
  language = 'tr';
  
  // Şifre alanları
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  
  // Şifre görünürlük durumları
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;
  
  // Şifre gereksinimleri
  requirements = {
    minLength: false,
    specialChar: false,
    uppercase: false
  };
  
  // Modal referansları
  @ViewChild('successModal') successModal?: ElementRef;
  @ViewChild('warningModal') warningModal?: ElementRef;
  @ViewChild('errorModal') errorModal?: ElementRef;
  
  ngAfterViewInit() {
    // Bootstrap yüklendikten sonra modal'ları hazırla
  }
  
  toggleCurrentPassword() {
    this.showCurrentPassword = !this.showCurrentPassword;
  }
  
  toggleNewPassword() {
    this.showNewPassword = !this.showNewPassword;
  }
  
  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
  
  checkPasswordRequirements() {
    this.requirements.minLength = this.newPassword.length >= 8;
    this.requirements.specialChar = /[%&.]/.test(this.newPassword);
    this.requirements.uppercase = /[A-Z]/.test(this.newPassword);
  }
  
  areAllRequirementsMet(): boolean {
    return this.requirements.minLength && 
           this.requirements.specialChar && 
           this.requirements.uppercase;
  }
  
  onPasswordSubmit(event: Event) {
    event.preventDefault();
    console.log('Form submit edildi');
    
    // Boş alan kontrolü
    if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
      console.log('Boş alan var');
      this.showErrorModal();
      return;
    }
    
    // Yeni şifrelerin eşleşme kontrolü
    if (this.newPassword !== this.confirmPassword) {
      console.log('Şifreler eşleşmiyor');
      this.showErrorModal();
      return;
    }
    
    // Mevcut şifre ile yeni şifre aynı mı kontrolü
    if (this.currentPassword === this.newPassword) {
      console.log('Aynı şifre');
      this.showWarningModal();
      return;
    }
    
    // Şifre gereksinimleri kontrolü
    if (!this.areAllRequirementsMet()) {
      console.log('Gereksinimler karşılanmadı');
      this.showErrorModal();
      return;
    }
    
    // Başarılı - şifre güncellendi
    console.log('Başarılı');
    this.showSuccessModal();
    this.resetPasswordForm();
  }
  
  showSuccessModal() {
    setTimeout(() => {
      const modalElement = document.getElementById('successModal');
      console.log('Success modal element:', modalElement);
      if (modalElement) {
        // Önce mevcut backdrop'u temizle
        this.removeBackdrop();
        
        // Bootstrap modal kullan
        if ((window as any).bootstrap && (window as any).bootstrap.Modal) {
          const modal = new (window as any).bootstrap.Modal(modalElement, {
            backdrop: true,
            keyboard: true
          });
          modal.show();
        } else {
          // Fallback: Manuel göster
          modalElement.classList.add('show');
          modalElement.style.display = 'block';
          modalElement.setAttribute('aria-hidden', 'false');
          document.body.classList.add('modal-open');
          this.addBackdrop();
        }
      }
    }, 100);
  }
  
  showWarningModal() {
    setTimeout(() => {
      const modalElement = document.getElementById('warningModal');
      console.log('Warning modal element:', modalElement);
      if (modalElement) {
        this.removeBackdrop();
        if ((window as any).bootstrap && (window as any).bootstrap.Modal) {
          const modal = new (window as any).bootstrap.Modal(modalElement, {
            backdrop: true,
            keyboard: true
          });
          modal.show();
        } else {
          modalElement.classList.add('show');
          modalElement.style.display = 'block';
          modalElement.setAttribute('aria-hidden', 'false');
          document.body.classList.add('modal-open');
          this.addBackdrop();
        }
      }
    }, 100);
  }
  
  showErrorModal() {
    setTimeout(() => {
      const modalElement = document.getElementById('errorModal');
      console.log('Error modal element:', modalElement);
      if (modalElement) {
        this.removeBackdrop();
        if ((window as any).bootstrap && (window as any).bootstrap.Modal) {
          const modal = new (window as any).bootstrap.Modal(modalElement, {
            backdrop: true,
            keyboard: true
          });
          modal.show();
        } else {
          modalElement.classList.add('show');
          modalElement.style.display = 'block';
          modalElement.setAttribute('aria-hidden', 'false');
          document.body.classList.add('modal-open');
          this.addBackdrop();
        }
      }
    }, 100);
  }
  
  addBackdrop() {
    const existingBackdrop = document.getElementById('modalBackdrop');
    if (!existingBackdrop) {
      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop fade show';
      backdrop.id = 'modalBackdrop';
      backdrop.addEventListener('click', () => this.closeAllModals());
      document.body.appendChild(backdrop);
    }
  }
  
  removeBackdrop() {
    const backdrop = document.getElementById('modalBackdrop');
    if (backdrop) {
      backdrop.remove();
    }
    document.body.classList.remove('modal-open');
  }
  
  closeAllModals() {
    ['successModal', 'warningModal', 'errorModal'].forEach(id => {
      const modal = document.getElementById(id);
      if (modal) {
        modal.classList.remove('show');
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
      }
    });
    this.removeBackdrop();
  }
  
  resetPasswordForm() {
    this.currentPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
    this.requirements = {
      minLength: false,
      specialChar: false,
      uppercase: false
    };
  }
  
  openDatePicker() {
    const dateInput = document.getElementById('birthDate') as HTMLInputElement;
    if (dateInput) {
      dateInput.showPicker();
    }
  }
}
