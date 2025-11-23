import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeeModel } from '../model/Employee';

@Component({

  selector: 'app-details',
  imports: [  ReactiveFormsModule],
  templateUrl: './details.html',
  styleUrl: './details.css',

})





export class Details {

employeeForm : FormGroup= new FormGroup({});

  employeeObj: EmployeeModel = new EmployeeModel();
  employeeList : EmployeeModel[] = [];

  constructor(){

    this.CreateForm();
    const oldData = localStorage.getItem("empData");
    if(oldData != null){
      const parseData = JSON.parse(oldData);
      this.employeeList = parseData;
  }
}

CreateForm(){
    this.employeeForm = new FormGroup({
      empId: new FormControl(this.employeeObj.empId),
      name: new FormControl(this.employeeObj.name),
      address: new FormControl(this.employeeObj.address),
      city: new FormControl(this.employeeObj.city),
      state: new FormControl(this.employeeObj.state),
      emailId: new FormControl(this.employeeObj.emailId),
      contactNo: new FormControl(this.employeeObj.contactNo),
      pincode: new FormControl(this.employeeObj.pincode),


    })

}

onsave(){
  const oldData =localStorage.getItem("empData");
  if(oldData != null ){
    const parseData = JSON.parse(oldData);
    this.employeeForm.controls['empId'].setValue(parseData.empId + 1);
    this.employeeList.unshift(this.employeeForm.value);

  }else{
    this.employeeList.unshift(this.employeeForm.value);


  }

  localStorage.setItem("empData",JSON.stringify(this.employeeList));
  this.employeeObj=new EmployeeModel();
  this.CreateForm()

}


onedit(item:EmployeeModel){
this.employeeObj=item;
this.CreateForm()


}

  onupdate() {
    // const id = this.employeeForm.controls['empId'].value;

    const record = this.employeeList.find(m => m.empId ==  this.employeeForm.controls['empId'].value);

    if (record!= undefined) {
      record.name = this.employeeForm.controls['name'].value;
      record.emailId = this.employeeForm.controls['emailId'].value;
      record.contactNo = this.employeeForm.controls['contactNo'].value;
      // record.city = this.employeeForm.controls['city'].value;
      // record.state = this.employeeForm.controls['state'].value;
      record.address = this.employeeForm.controls['address'].value;
      // record.pincode = this.employeeForm.controls['pincode'].value;
    }

    localStorage.setItem("EmpData", JSON.stringify(this.employeeList));

    this.employeeObj = new EmployeeModel();
    this.CreateForm();
  }

  ondelete(id:number){
    const isDelete = confirm("Are you sure you want to delete this record?");
    if(isDelete){
      const index = this.employeeList.findIndex(m => m.empId == id);
      this.employeeList.splice(index, 1);
      localStorage.setItem("EmpData", JSON.stringify(this.employeeList));
    }


  }


}
