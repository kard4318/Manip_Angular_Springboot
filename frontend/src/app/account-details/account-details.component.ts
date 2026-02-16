import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Account } from '../account';
import { AccountService } from '../account.service';

@Component({
  selector: 'app-account-details',
  templateUrl: './account-details.component.html',
  styleUrls: ['./account-details.component.css']
})
export class AccountDetailsComponent implements OnInit {

  id: number;
  account: Account;

  constructor(private route: ActivatedRoute, 
    private accountService: AccountService,
    private router: Router) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];

    this.account = new Account();
    this.accountService.getAccount(this.id).subscribe(data => {
      this.account = data;
    });
  }

  goToAccountList() {
    this.router.navigate(['/accounts']);
  }
}
