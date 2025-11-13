import { Injectable } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { environment } from "../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class ServiceFiles {

  private url = environment.urlApiFile + "api/testingfiles";

  constructor(private http: HttpClient) {}

  async uploadFile(file: File): Promise<any> {
    const base64 = await this.readFileAsBase64(file);
    const body = {
      Filename: file.name,
      FileContent: base64
    };

    console.log(base64);
    return this.http.post(this.url, body).toPromise(); 
  }

  private readFileAsBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.includes(',') ? result.split(',')[1] : result;
        resolve(base64);
      };
      
      reader.readAsDataURL(file);
    });
  }
}
