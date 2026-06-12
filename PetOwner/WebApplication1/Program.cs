

using Application.Interfaces;
using Application.Services;
using Infrastructure.Data;
using Infrastructure.Http;
using Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

/*Para rodar api*/
builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite("Data Source=app.db"));
builder.Services.AddScoped<IPetOwner, PetOwnerRepository>();
builder.Services.AddScoped<PetOwnerService>();
/*Para rodar api*/


//Comunicação dos micro serviços HttClient
builder.Services.AddHttpClient<IDogClient, DogClient>(Client =>
{
    Client.BaseAddress = new Uri("https://localhost:7022/");
});
builder.Services.AddScoped<PetOwnerService>();


var app = builder.Build();
//Criar banco de dados
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

    // Configure the HTTP request pipeline.
    if (app.Environment.IsDevelopment())
    {
        app.UseSwagger();
        app.UseSwaggerUI();
    }

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
