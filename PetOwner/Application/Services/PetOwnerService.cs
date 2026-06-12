using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs;
using Application.Interfaces;
using Domain.Entities;

namespace Application.Services
{
    public class PetOwnerService
    {
        private readonly IPetOwner _repository;
        private readonly IDogClient _repositoryDog;

        public PetOwnerService(IPetOwner repository, IDogClient repositoryDog)
        {
            _repository = repository;
            _repositoryDog = repositoryDog;
        }

        public async Task Save(PetOwner petOwner)
        {

            //Pegando a data atual para eu conseguir fazer o calculo que eu quero
            //pois eu quero que se ele coloque uma data de nascimento que no calculo
            //de menos de 18 aconteça um erro.
            //Então pego a data atual que é DateTime.Today.Year e petOwner.BirthDate.Year;
            //que é o que vou inserir para o tutor
            var age = DateTime.Today.Year - petOwner.BirthDate.Year;

            //Com esse comando abaixo eu faço para conseguir fazer o relacionamento
            //entre PetOwner (Tutor) e Dog (cachorro)
            //associar tutor a dog se ele existir, ou seja se eu colocar
            //em PetOwner (tutor) um id do Dog (cachorro), que não existe ele
            //não vai salvar, vai dar erro, só vai funcionar se existir
            var dogExists = await _repositoryDog.DogExists(petOwner.DogId);
            if (!dogExists)
            {
                throw new Exception("Dog don't exists");
            }

            //Se o dog já tiver sido adotado ou seja associado um PetOwner (tutor)
            //ou seja
            //O Id do dog(Cachorro) tiver sido associado ao petOwner(tutor)
            //ele não salvar, pois o cachorro ja foi adotado e  tutores diferentes
            //não podem adotar o mesmo cachorro.
            //Porque True? pq quando eu fiz o comando
            //var dogExists = await _repositoryDog.DogExists(petOwner.DogId);
            //ele volta false ou true pq o metodo DogExits que criei lá no interface
            //ele volta um bool

            if (dogExists == true )
            {
                throw new Exception("Dog ja foi adotado");
            }

            if (petOwner.Age < 18)
            {
                throw new Exception("You are a minor!");
            }
            else if(age < 18)
            {
                throw new Exception("Birth Date is invalid!");
            }
            else if (petOwner.Salary < 1621)
            {
                throw new Exception("Invalid! Your salary must be greater than 1,621.00");
            }


            await _repository.Save(petOwner);
        }
          
        public async Task<PetOwner?>FindById(Guid Id)
        {
            return await _repository.FindById(Id);
             
        }

        public async Task<IEnumerable<PetOwner>> FindAll()
        {
            return await _repository.FindAll();
        }


        public async Task Delete (Guid id)
        {
            var po = await _repository.FindById(id);

            await _repository.Delete(po);
        }

        public async Task Update(Guid id, PetOwner petOwnerUpdate)
        {
            var po = await _repository.FindById(id);

            po.Name = petOwnerUpdate.Name;
            po.Age = petOwnerUpdate.Age;
            po.Cpf = petOwnerUpdate.Cpf;
            po.BirthDate = petOwnerUpdate.BirthDate;
            po.Salary = petOwnerUpdate.Salary;

            await _repository.Update(po);
        }



        public async Task<List<PetOwnerDogDtoResponse>> FindAllPetOwnerDog()
        {
            var petOwners = await _repository.FindAll();
            var result = new List<PetOwnerDogDtoResponse>();

            foreach(var petOwner in petOwners)
            {
                var dog = await _repositoryDog.GetDogById(petOwner.DogId);

                result.Add(new PetOwnerDogDtoResponse
                {
                    Id = petOwner.Id,
                    Name = petOwner.Name,
                    Age = petOwner.Age,
                    Cpf = petOwner.Cpf,
                    BirthDate = petOwner.BirthDate,
                    Salary = petOwner.Salary,
                    Dog = dog


                });
            }
            return result;
        }
    }
}
