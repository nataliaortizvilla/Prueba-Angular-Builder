import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';

import { FormControl, Validators, FormGroup, FormBuilder } from '@angular/forms';

import { Subject } from 'rxjs';
import { takeUntil, delay } from 'rxjs/operators';
import { MessageService } from 'primeng/api';
import { TranslateService } from '@ngx-translate/core';
import { UserProfileService } from '../../services/user-profile.service';
import { passwordMatcher } from '../../validators/password-matcher.function';

@Component({
	selector: 'app-user-profile',
	templateUrl: './user-profile.component.html',
	styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {

	dConfirm= false
	confirmPass: FormControl = new FormControl (null, [Validators.required])

	dPass = false
	passInvalid=false
	isInvalidFormPass: boolean
	isPassMatch: boolean = true
	passwordForm: FormGroup
	unsubscribe$ = new Subject<void>()

	@Input() displayDialog: boolean
	@Input() infoDialgo: any
	@Output() onHide = new EventEmitter<any>()

	userEmail: string
	langActive = new FormControl(null, [Validators.required])
	listOfLanguages: Array<any>

	constructor(
		private fb: FormBuilder, private messageService: MessageService,
		public translate: TranslateService, private userProfileService: UserProfileService) { }

	ngOnInit() {
		this.passwordForm = this.fb.group({
			password:			[null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[^\w\s]).{8,}$/)]],
			confirmPassword:	[null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[^\w\s]).{8,}$/)]],
			oldPassword:		[null, [Validators.required]]
		}, passwordMatcher)

		const langs = this.translate.getLangs();
		this.infoDialgo.listOfLanguages = this.infoDialgo.listOfLanguages.filter((item) => langs.includes(item.id.toLowerCase()));
		this.userEmail = this.infoDialgo.email
		this.listOfLanguages = this.infoDialgo.listOfLanguages
		const value = this.listOfLanguages.find(l => l.id === this.infoDialgo.language.toUpperCase())
		this.langActive.setValue(value)

		this.passwordForm.valueChanges
		.pipe(takeUntil(this.unsubscribe$), delay(750))
		.subscribe(res =>{
			if (this.passwordForm.get('oldPassword').valid && this.passwordForm.get('password').dirty && this.passwordForm.get('confirmPassword').dirty) {
				res.password===res.confirmPassword? this.isPassMatch=true : this.isPassMatch=false
				this.passwordForm.invalid? this.isInvalidFormPass=true : this.isInvalidFormPass=false
			}
			if (this.passInvalid || (this.isInvalidFormPass && this.isPassMatch)) {
				this.messageService.clear('passToast')
				this.messageService.add({key: 'passToast', sticky: true, severity:'info', summary:'Password Policy'})
			}else{
				this.messageService.clear('passToast')
			}
		})
	}


	onSubmitPassword(){

		if (this.passwordForm.valid) {
			const value = {...this.passwordForm.value}
			this.userProfileService.changePassword(value.password, value.confirmPassword, value.oldPassword)
			.then(response =>{
				this.passwordForm.reset()
				this.dPass = false
				this.messageService.clear()
				this.messageService.add({
					severity: 'success',
					summary: this.translate.instant('SUCCESSFUL PETITION'),
					detail: this.translate.instant('PASSWORD SUCCESSFULLY UPDATED')
				})
			})
			.catch(err => {
				console.log(err)
				this.messageService.clear()
				this.messageService.add({
					severity: 'error',
					summary: err.statusText,
					detail: err.error.desc
				})
			})
		}
	}

	async updateUserLang(){

		this.dConfirm = false

		if (this.langActive.valid && this.confirmPass.valid) {

			const res = await this.userProfileService.getUserByEmail(this.userEmail)
			let user = res.content[0]
			user = {
				...user,
				language: this.langActive.value,
				password: this.confirmPass.value,
				authenticationMode: 'USER_PASSWORD'
			}

			this.userProfileService.updateLanguage(user).then(res =>{
				this.messageService.clear()
				this.messageService.add({
					severity: 'success',
					summary: this.translate.instant('SUCCESSFUL PETITION'),
					detail: this.translate.instant('LANGAUGE SUCCESSFULLY UPDATED')
				})
			})
			.catch(err => {
				this.messageService.clear()
				this.messageService.add({
					severity: 'error',
					summary: err.statusText,
					detail: err.error.desc
				})
			})

			this.confirmPass.reset()
		}

	}
}
