import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-employeecrud',        // Sélecteur utilisé dans le HTML
  templateUrl: './employeecrud.component.html',    // Chemin vers le fichier HTML du composant
  styleUrls: ['./employeecrud.component.scss']    // Chemin vers le fichier de styles du composant
})
export class EmployeecrudComponent implements OnInit {

  // Tableau pour stocker les données des employés
  EmployeeArray: any[] = [];

  // Indicateur pour savoir si les résultats sont chargés
  isResultLoaded = false;

  // Indicateur pour activer ou désactiver le formulaire de mise à jour
  isUpdateFormActive = false;

  // Variables pour stocker les données du formulaire
  name: string = "";
  address: string = "";
  mobile: string = "";

  // Identifiant de l'employé actuel
  currentEmployeeID = "";

  // Messages utilisateur
  messageType: 'success' | 'error' | '' = '';
  messageText = '';
  searchTerm = '';
  currentPage = 1;
  pageSize = 5;

  get filteredEmployees(): any[] {
    const source = this.EmployeeArray.filter((employee) => {
      if (!this.searchTerm.trim()) {
        return true;
      }

      const term = this.searchTerm.toLowerCase();
      return [employee.name, employee.address, employee.mobile]
        .some((value) => String(value).toLowerCase().includes(term));
    });

    return source.slice((this.currentPage - 1) * this.pageSize, this.currentPage * this.pageSize);
  }

  get totalPages(): number {
    const filteredCount = this.EmployeeArray.filter((employee) => {
      if (!this.searchTerm.trim()) {
        return true;
      }

      const term = this.searchTerm.toLowerCase();
      return [employee.name, employee.address, employee.mobile]
        .some((value) => String(value).toLowerCase().includes(term));
    }).length;

    return Math.max(1, Math.ceil(filteredCount / this.pageSize));
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  // Constructeur du composant, utilisé pour injecter des dépendances
  constructor(private apiService: ApiService) {}

  // Méthode appelée lors de l'initialisation du composant
  ngOnInit(): void {
    this.getAllEmployee();
  }

  // Méthode pour récupérer tous les employés depuis l'API
  getAllEmployee() {
    this.isResultLoaded = false;
    this.apiService.getEmployees()
      .subscribe((resultData: any) => {
        this.EmployeeArray = resultData;
        this.isResultLoaded = true;
      }, (error) => {
        console.error('Erreur de récupération des employés', error);
        this.isResultLoaded = true;
      });
  }

  private showMessage(type: 'success' | 'error' | '', text: string) {
    this.messageType = type;
    this.messageText = text;
  }

  private getErrorMessage(error: any): string {
    if (error?.error?.errors) {
      const firstError = Object.values(error.error.errors)[0];
      if (Array.isArray(firstError) && firstError.length > 0) {
        return firstError[0];
      }
    }

    return error?.error?.message || 'An unexpected error occurred.';
  }

  isFormValid(): boolean {
    return this.name.trim().length >= 2 && this.address.trim().length >= 2 && this.mobile.trim().length >= 7;
  }

  resetForm() {
    this.name = '';
    this.address = '';
    this.mobile = '';
    this.currentEmployeeID = '';
    this.isUpdateFormActive = false;
    this.currentPage = 1;
    this.showMessage('', '');
  }

  // Méthode pour enregistrer un nouvel employé
  register() {
    if (!this.isFormValid()) {
      this.showMessage('error', 'Please fill all fields correctly.');
      return;
    }

    const bodyData = {
      name: this.name.trim(),
      address: this.address.trim(),
      mobile: this.mobile.trim()
    };

    this.apiService.createEmployee(bodyData).subscribe((resultData: any) => {
      console.log(resultData);
      this.showMessage('success', 'Employee Registered Successfully');
      this.getAllEmployee();
      this.resetForm();
    }, (error) => {
      console.error('Erreur lors de l’enregistrement', error);
      this.showMessage('error', this.getErrorMessage(error));
    });
  }

  // Méthode pour définir les données d'un employé pour la mise à jour
  setUpdate(data: any) {
    this.name = data.name;
    this.address = data.address;
    this.mobile = data.mobile;
    this.currentEmployeeID = data.id;
    this.isUpdateFormActive = true;
    this.showMessage('', '');
  }

  // Méthode pour mettre à jour les enregistrements d'un employé
  UpdateRecords() {
    if (!this.isFormValid()) {
      this.showMessage('error', 'Please fill all fields correctly.');
      return;
    }

    const bodyData = {
      name: this.name.trim(),
      address: this.address.trim(),
      mobile: this.mobile.trim(),
    };

    this.apiService.updateEmployee(this.currentEmployeeID, bodyData).subscribe((resultData: any) => {
      console.log(resultData);
      this.showMessage('success', 'Employee Updated Successfully');
      this.getAllEmployee();
      this.resetForm();
    }, (error) => {
      console.error('Erreur lors de la mise à jour', error);
      this.showMessage('error', this.getErrorMessage(error));
    });
  }

  // Méthode pour sauvegarder les données (utilisée pour l'enregistrement ou la mise à jour)
  save() {
    if (this.currentEmployeeID === '') {
      this.register();
    } else {
      this.UpdateRecords();
    }
  }

  // Méthode pour définir les données d'un employé pour la suppression
  setDelete(data: any) {
    const confirmed = window.confirm(`Delete ${data.name}?`);
    if (!confirmed) {
      return;
    }

    this.apiService.deleteEmployee(data.id).subscribe((resultData: any) => {
      console.log(resultData);
      this.showMessage('success', 'Employee Deleted Successfully');
      this.getAllEmployee();
    }, (error) => {
      console.error('Erreur lors de la suppression', error);
      this.showMessage('error', this.getErrorMessage(error));
    });
  }
}
