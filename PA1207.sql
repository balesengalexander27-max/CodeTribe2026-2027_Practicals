Create Database  CodeTribeStudentsDB;

use CodetribeStudentsDB;
Create Table Students(
StudentID Int,
StudentName Varchar(250),
Age Int,
Gender varchar(250)
);

Show Tables;

Insert into Students(StudentID, StudentName, Age, Gender)
Values
(001, "Caitlin", 20, "Female"),
(002, "Thabang", 29, "Male"),
(003, "Mojalefa", 23, "Male"),
(005, "Naledi", 26, "Female");

select * from Students;

select * 
from students
where age > 25 and gender = "Male";